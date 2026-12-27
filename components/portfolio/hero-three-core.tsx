"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import * as THREE from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"
import { Box, ExternalLink, Github, RotateCcw } from "lucide-react"
import { FEATURED_PROJECTS, type PortfolioProject } from "@/lib/portfolio-data"

const CyberHologram = dynamic(() => import("@/components/portfolio/cyber-hologram"), {
  ssr: false,
  loading: () => (
    <div className="h-[290px] bg-[#0C0E12] flex items-center justify-center font-mono text-xs text-[#9B8F7F]">
      Carregando console CLI...
    </div>
  ),
})

const PROJECT_THUMBS: Record<string, string> = {
  "headroom-shield": "/images/headroom-shield-thumb.webp",
  "cloud-iam-zero-trust": "/images/cloud-iam-zero-trust-thumb.webp",
  "aegis-llm-guard": "/images/aegis-llm-guard-thumb.webp",
  "sre-osv-sentinel": "/images/sre-osv-sentinel-thumb.webp",
}

interface HoverTooltip {
  x: number
  y: number
  title: string
}

export default function HeroThreeCore() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [mode, setMode] = useState<"3d" | "console">("3d")
  const [selectedProject, setSelectedProject] = useState<PortfolioProject>(FEATURED_PROJECTS[0])
  const [hoveredTooltip, setHoveredTooltip] = useState<HoverTooltip | null>(null)
  const selectedIdRef = useRef<string>(FEATURED_PROJECTS[0].id)
  const resetOrbitRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    selectedIdRef.current = selectedProject.id
  }, [selectedProject])

  useEffect(() => {
    if (mode !== "3d") return
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const isMobile =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isMobile || (window.devicePixelRatio || 1) < 2,
        alpha: true,
        powerPreference: isMobile ? "default" : "high-performance",
      })
    } catch {
      return
    }

    const getSize = () => ({
      w: Math.max(280, container.clientWidth),
      h: Math.max(290, container.clientHeight),
    })

    const initial = getSize()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75))
    renderer.setSize(initial.w, initial.h, false)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, initial.w / initial.h, 0.1, 100)
    camera.position.set(0, 0.08, 7.1)

    let pmrem: THREE.PMREMGenerator | null = null
    let envTarget: THREE.WebGLRenderTarget | null = null
    if (!isMobile) {
      pmrem = new THREE.PMREMGenerator(renderer)
      envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04)
      scene.environment = envTarget.texture
    } else {
      // Lightweight 3-point hemisphere ambient on mobile avoids synchronous PMREM cubemap stall
      scene.add(new THREE.HemisphereLight(0xefbe74, 0x161922, 1.35))
    }

    // Warm brushed brass tungsten key + cool architectural rim + mouse specular light
    const warmKey = new THREE.DirectionalLight(0xefbe74, 2.6)
    warmKey.position.set(5.2, 4.8, 5.0)
    scene.add(warmKey)

    const coolRim = new THREE.DirectionalLight(0xa6c9fa, 1.65)
    coolRim.position.set(-5.5, -2.5, 3.2)
    scene.add(coolRim)

    const mouseLight = new THREE.PointLight(0xefbe74, 6.2, 16, 1.5)
    mouseLight.position.set(1.8, 1.4, 4.2)
    scene.add(mouseLight)

    const root = new THREE.Group()
    scene.add(root)

    // Inner obsidian machined titanium core
    const coreGeo = new THREE.IcosahedronGeometry(1.06, 1)
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x16171c,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    root.add(coreMesh)

    // Smoked optical glass shell (single-pass clearcoat on mobile to skip heavy transmission FBO pass)
    const glassGeo = new THREE.OctahedronGeometry(1.5, 1)
    const glassMat = isMobile
      ? new THREE.MeshPhysicalMaterial({
          color: 0xd3c4b4,
          metalness: 0.15,
          roughness: 0.08,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          transparent: true,
          opacity: 0.42,
          flatShading: true,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0xd3c4b4,
          metalness: 0.08,
          roughness: 0.08,
          transmission: 0.72,
          thickness: 1.4,
          ior: 1.52,
          transparent: true,
          opacity: 0.85,
          flatShading: true,
        })
    const glassMesh = new THREE.Mesh(glassGeo, glassMat)
    root.add(glassMesh)

    // Warm brushed brass geodesic wireframe cage (#EFBE74)
    const cageGeo = new THREE.IcosahedronGeometry(1.78, 0)
    const cageEdges = new THREE.EdgesGeometry(cageGeo)
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xefbe74,
      transparent: true,
      opacity: 0.42,
    })
    const cageLines = new THREE.LineSegments(cageEdges, cageMat)
    root.add(cageLines)

    // Custom GLSL Fresnel Volumetric Brushed-Brass Aura Shell
    const fresnelGeo = new THREE.IcosahedronGeometry(1.64, isMobile ? 2 : 3)
    const fresnelMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColorBrass: { value: new THREE.Color(0xefbe74) },
        uColorSky: { value: new THREE.Color(0xa6c9fa) },
      },
      vertexShader: `
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vNormalWorld = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorBrass;
        uniform vec3 uColorSky;
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        varying vec3 vLocalPos;
        void main() {
          float ndotv = clamp(dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, 2.8);
          float contour = 0.72 + 0.28 * sin(vLocalPos.y * 22.0 - uTime * 1.4);
          float mixFactor = smoothstep(-1.4, 1.4, vLocalPos.y + sin(uTime * 0.6) * 0.35);
          vec3 col = mix(uColorBrass, uColorSky, mixFactor * 0.32);
          float alpha = fresnel * contour * 0.34;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })
    const fresnelShell = new THREE.Mesh(fresnelGeo, fresnelMat)
    root.add(fresnelShell)

    // Custom GLSL Procedural Topographic Horizon Grid Plane
    const gridSegs = isMobile ? 20 : 36
    const gridGeo = new THREE.PlaneGeometry(11.5, 11.5, gridSegs, gridSegs)
    const gridMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColorBrass: { value: new THREE.Color(0xefbe74) },
        uColorBorder: { value: new THREE.Color(0x4f4539) },
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        varying float vElevation;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float dist = length(pos.xy - uMouse * 2.2);
          float wave = sin(pos.x * 0.9 + uTime * 0.75) * cos(pos.y * 0.9 - uTime * 0.55) * 0.14;
          float mouseRipple = exp(-dist * 0.45) * 0.22;
          pos.z += wave + mouseRipple;
          vElevation = pos.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorBrass;
        uniform vec3 uColorBorder;
        varying vec2 vUv;
        varying float vElevation;
        void main() {
          vec2 cell = abs(fract(vUv * 18.0 - 0.5) - 0.5);
          float line = smoothstep(0.038, 0.008, min(cell.x, cell.y));
          float radialFade = 1.0 - smoothstep(0.12, 0.49, length(vUv - 0.5));
          vec3 col = mix(uColorBorder, uColorBrass, clamp(vElevation * 2.2 + 0.35, 0.0, 1.0));
          float alpha = line * radialFade * 0.34;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })
    const topoFloor = new THREE.Mesh(gridGeo, gridMat)
    topoFloor.rotation.x = -Math.PI * 0.44
    topoFloor.position.set(0, -2.05, -0.6)
    scene.add(topoFloor)

    // Precision machined brushed-brass & bronze gyroscope rings
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xc89b54,
      metalness: 0.92,
      roughness: 0.22,
    })
    const ring1Geo = new THREE.TorusGeometry(2.22, 0.02, isMobile ? 10 : 16, isMobile ? 64 : 112)
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1)
    ring1.rotation.set(1.12, 0.4, 0)
    root.add(ring1)

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x4f4539,
      metalness: 0.85,
      roughness: 0.28,
    })
    const ring2Geo = new THREE.TorusGeometry(2.62, 0.013, isMobile ? 8 : 14, isMobile ? 64 : 112)
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2)
    ring2.rotation.set(-0.68, 0.85, 0.25)
    root.add(ring2)

    // 4 Interactive Orbiting Project Nodes
    const nodeAngles = [0.35, 1.95, 3.55, 5.1]
    const nodeColors = ["#EFBE74", "#A6C9FA", "#DDC39F", "#E2E2E8"]
    const interactiveNodes: Array<{
      project: PortfolioProject
      group: THREE.Group
      sphere: THREE.Mesh
      halo: THREE.Mesh
      connector: THREE.Line
    }> = []

    const disposableGeos: THREE.BufferGeometry[] = [
      coreGeo,
      glassGeo,
      cageGeo,
      cageEdges,
      fresnelGeo,
      gridGeo,
      ring1Geo,
      ring2Geo,
    ]
    const disposableMats: THREE.Material[] = [
      coreMat,
      glassMat,
      cageMat,
      fresnelMat,
      gridMat,
      ringMat1,
      ringMat2,
    ]

    FEATURED_PROJECTS.forEach((project, idx) => {
      const tone = nodeColors[idx % nodeColors.length]
      const radius = idx % 2 === 0 ? 2.22 : 2.62
      const angle = nodeAngles[idx]
      const tilt = idx % 2 === 0 ? 0.45 : -0.52

      const group = new THREE.Group()
      const pos = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * Math.sin(tilt),
        Math.sin(angle) * radius * Math.cos(tilt)
      )
      group.position.copy(pos)

      const sphereGeo = new THREE.SphereGeometry(0.145, 28, 28)
      const sphereMat = new THREE.MeshPhysicalMaterial({
        color: tone,
        metalness: 0.82,
        roughness: 0.16,
        clearcoat: 1.0,
        emissive: tone,
        emissiveIntensity: 0.18,
      })
      const sphere = new THREE.Mesh(sphereGeo, sphereMat)
      sphere.userData = { projectId: project.id }

      const haloGeo = new THREE.RingGeometry(0.21, 0.235, 36)
      const haloMat = new THREE.MeshBasicMaterial({
        color: tone,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      })
      const halo = new THREE.Mesh(haloGeo, haloMat)

      group.add(sphere)
      group.add(halo)
      root.add(group)

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        pos,
      ])
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xefbe74,
        transparent: true,
        opacity: 0.18,
      })
      const connector = new THREE.Line(lineGeo, lineMat)
      root.add(connector)

      disposableGeos.push(sphereGeo, haloGeo, lineGeo)
      disposableMats.push(sphereMat, haloMat, lineMat)
      interactiveNodes.push({ project, group, sphere, halo, connector })
    })

    let isDragging = false
    let prevX = 0
    let prevY = 0
    let downPos = { x: 0, y: 0 }
    let targetRotX = 0.2
    let targetRotY = -0.32
    let localMouseX = 0
    let localMouseY = 0
    let hoveredNodeId: string | null = null

    resetOrbitRef.current = () => {
      targetRotX = 0.2
      targetRotY = -0.32
    }

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    const tempVec = new THREE.Vector3()
    const targetScaleVec = new THREE.Vector3()
    const mouseTargetVec2 = new THREE.Vector2()

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((clientY - rect.top) / rect.height) * 2 + 1
      localMouseX = nx
      localMouseY = ny
      pointer.set(nx, ny)
    }

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true
      prevX = e.clientX
      prevY = e.clientY
      downPos = { x: e.clientX, y: e.clientY }
      canvas.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY)
      if (isDragging) {
        targetRotY += (e.clientX - prevX) * 0.008
        targetRotX = Math.max(-1.1, Math.min(1.1, targetRotX + (e.clientY - prevY) * 0.007))
        prevX = e.clientX
        prevY = e.clientY
        setHoveredTooltip(null)
        return
      }

      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(interactiveNodes.map((n) => n.sphere))
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.projectId as string
        hoveredNodeId = hitId
        canvas.style.cursor = "pointer"
        const node = interactiveNodes.find((n) => n.project.id === hitId)
        if (node) {
          node.group.getWorldPosition(tempVec)
          tempVec.project(camera)
          const rect = canvas.getBoundingClientRect()
          setHoveredTooltip({
            x: (tempVec.x * 0.5 + 0.5) * rect.width,
            y: (-tempVec.y * 0.5 + 0.5) * rect.height,
            title: node.project.title,
          })
        }
      } else {
        hoveredNodeId = null
        canvas.style.cursor = "grab"
        setHoveredTooltip(null)
      }
    }

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y)
      isDragging = false
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId)
      }
      if (moved < 6) {
        updatePointer(e.clientX, e.clientY)
        raycaster.setFromCamera(pointer, camera)
        const hits = raycaster.intersectObjects(interactiveNodes.map((n) => n.sphere))
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.projectId as string
          const found = FEATURED_PROJECTS.find((p) => p.id === hitId)
          if (found) setSelectedProject(found)
        }
      }
    }

    const onPointerLeave = () => {
      if (!isDragging) {
        localMouseX = 0
        localMouseY = 0
      }
      hoveredNodeId = null
      setHoveredTooltip(null)
    }

    const resizeObserver = new ResizeObserver(() => {
      const { w, h } = getSize()
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    })
    resizeObserver.observe(container)

    canvas.addEventListener("pointerdown", onPointerDown)
    canvas.addEventListener("pointermove", onPointerMove)
    canvas.addEventListener("pointerup", onPointerUp)
    canvas.addEventListener("pointerleave", onPointerLeave)

    const clock = new THREE.Clock()
    let rafId = 0
    let isInView = true
    let isTabVisible = !document.hidden

    const shouldRender = () => isInView && isTabVisible

    const startLoop = () => {
      if (!rafId && shouldRender()) {
        clock.getDelta()
        rafId = requestAnimationFrame(animate)
      }
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true
        if (isInView) startLoop()
      },
      { threshold: 0.05 }
    )
    intersectionObserver.observe(container)

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden
      if (isTabVisible) startLoop()
    }
    document.addEventListener("visibilitychange", onVisibilityChange)

    const animate = () => {
      rafId = 0
      if (!shouldRender()) return
      const t = clock.getElapsedTime()

      if (!isDragging) {
        targetRotY += 0.0024
      }

      root.rotation.y += (targetRotY + localMouseX * 0.4 - root.rotation.y) * 0.065
      root.rotation.x += (targetRotX - localMouseY * 0.28 - root.rotation.x) * 0.065

      mouseLight.position.x += (localMouseX * 4.5 - mouseLight.position.x) * 0.1
      mouseLight.position.y += (localMouseY * 3.5 - mouseLight.position.y) * 0.1

      coreMesh.rotation.y = t * 0.2
      coreMesh.rotation.x = Math.sin(t * 0.25) * 0.15
      glassMesh.rotation.y = -t * 0.12
      glassMesh.rotation.z = t * 0.07
      cageLines.rotation.z = -t * 0.06
      fresnelMat.uniforms.uTime.value = t
      gridMat.uniforms.uTime.value = t
      mouseTargetVec2.set(localMouseX, localMouseY)
      gridMat.uniforms.uMouse.value.lerp(mouseTargetVec2, 0.08)
      ring1.rotation.z = t * 0.14
      ring2.rotation.z = -t * 0.1

      interactiveNodes.forEach((node) => {
        const isSelected = selectedIdRef.current === node.project.id
        const isHovered = hoveredNodeId === node.project.id
        const s = isHovered ? 1.7 : isSelected ? 1.48 : 1.0
        targetScaleVec.set(s, s, s)
        node.group.scale.lerp(targetScaleVec, 0.14)
        node.halo.lookAt(camera.position)

        const mat = node.connector.material as THREE.LineBasicMaterial
        mat.opacity = isSelected || isHovered ? 0.55 : 0.16
      })

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    startLoop()

    return () => {
      cancelAnimationFrame(rafId)
      intersectionObserver.disconnect()
      document.removeEventListener("visibilitychange", onVisibilityChange)
      resizeObserver.disconnect()
      canvas.removeEventListener("pointerdown", onPointerDown)
      canvas.removeEventListener("pointermove", onPointerMove)
      canvas.removeEventListener("pointerup", onPointerUp)
      canvas.removeEventListener("pointerleave", onPointerLeave)
      envTarget?.dispose()
      pmrem?.dispose()
      disposableGeos.forEach((g) => g.dispose())
      disposableMats.forEach((m) => m.dispose())
      renderer.dispose()
    }
  }, [mode])

  const activeThumb = PROJECT_THUMBS[selectedProject.id]

  return (
    <div className="bg-[#0C0E12]/95 border border-[#4F4539] rounded-[4px] overflow-hidden flex flex-col">
      {/* Option A Integrated Architectural Header Bar */}
      <div className="px-4 py-3 bg-[#1E2024] border-b border-[#4F4539] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Box className="w-4 h-4 text-[#EFBE74] shrink-0" />
          <span className="font-mono text-[11px] font-medium text-[#E2E2E8] uppercase tracking-wider truncate">
            Hub Interativo // Three.js &amp; CLI
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {mode === "3d" && (
            <button
              type="button"
              onClick={() => resetOrbitRef.current?.()}
              title="Resetar órbita 3D"
              aria-label="Resetar órbita 3D"
              className="p-1.5 rounded-[2px] bg-[#0C0E12] border border-[#4F4539] text-[#D3C4B4] hover:border-[#EFBE74] hover:text-[#EFBE74] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
          <div
            role="tablist"
            aria-label="Alternar modo de visualização"
            className="inline-flex bg-[#0C0E12] border border-[#4F4539] rounded-[2px] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "3d"}
              onClick={() => setMode("3d")}
              className={`px-2.5 py-1 rounded-[2px] font-mono text-[11px] font-medium transition-colors duration-150 ${
                mode === "3d"
                  ? "bg-[#EFBE74] text-[#432C00]"
                  : "text-[#D3C4B4] hover:text-[#E2E2E8]"
              }`}
            >
              3D
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "console"}
              onClick={() => setMode("console")}
              className={`px-2.5 py-1 rounded-[2px] font-mono text-[11px] font-medium transition-colors duration-150 ${
                mode === "console"
                  ? "bg-[#EFBE74] text-[#432C00]"
                  : "text-[#D3C4B4] hover:text-[#E2E2E8]"
              }`}
            >
              CLI
            </button>
          </div>
        </div>
      </div>

      {mode === "3d" ? (
        <>
          <div
            ref={containerRef}
            className="relative w-full h-[300px] sm:h-[325px] bg-[#0C0E12] select-none"
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full block touch-none"
              aria-label="Cena interativa 3D em Three.js com materiais físicos de vidro e latão escovado"
            />

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="font-mono text-[11px] text-[#D3C4B4]">
                ARQUITETURA INTERATIVA · ZERO-TRUST
              </span>
              <span className="font-mono text-[11px] text-[#EFBE74]">
                GLSL SHADER / WEBGL
              </span>
            </div>

            {hoveredTooltip && (
              <div
                className="absolute pointer-events-none z-20 -translate-x-1/2 -translate-y-full -mt-3 px-2.5 py-1 rounded-[2px] bg-[#0C0E12]/95 border border-[#EFBE74] text-[11px] font-mono text-[#E2E2E8] whitespace-nowrap"
                style={{ left: hoveredTooltip.x, top: hoveredTooltip.y }}
              >
                {hoveredTooltip.title}
              </div>
            )}
          </div>

          {/* Node selector strip */}
          <div className="px-4 py-2.5 border-t border-[#4F4539] flex flex-wrap gap-1.5 bg-[#1A1C20]">
            {FEATURED_PROJECTS.map((proj) => {
              const active = proj.id === selectedProject.id
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className={`px-2.5 py-1 rounded-[2px] text-[11px] font-mono transition-colors duration-150 ${
                    active
                      ? "bg-[#EFBE74] text-[#432C00] font-semibold"
                      : "bg-[#0C0E12] text-[#D3C4B4] border border-[#4F4539] hover:border-[#EFBE74]"
                  }`}
                >
                  {proj.title}
                </button>
              )
            })}
          </div>

          {/* Active Node Inspector Bar with Editorial Photo Thumbnail */}
          <div className="p-4 border-t border-[#4F4539] bg-[#1E2024] flex gap-3.5 items-center">
            {activeThumb && (
              <div className="hidden sm:block w-24 h-20 rounded-[2px] overflow-hidden border border-[#4F4539] shrink-0 bg-[#0C0E12]">
                <img
                  src={activeThumb}
                  alt={selectedProject.title}
                  width={96}
                  height={80}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base text-[#E2E2E8] truncate">
                  {selectedProject.title}
                </h3>
                <span className="text-[11px] font-mono text-[#EFBE74] shrink-0 tabular-nums">
                  {selectedProject.version || "LIVE"}
                </span>
              </div>
              <p className="text-xs text-[#D3C4B4] leading-relaxed mt-1 line-clamp-2">
                {selectedProject.summary}
              </p>

              <div className="flex items-center gap-2 mt-2.5">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-[#EFBE74] text-[#432C00] hover:bg-[#C89B54] font-mono text-[11px] font-semibold uppercase transition-colors"
                  >
                    Abrir Studio
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-[#282A2E] border border-[#4F4539] hover:border-[#EFBE74] text-[#E2E2E8] font-mono text-[11px] transition-colors"
                >
                  <Github className="w-3 h-3" />
                  Código
                </a>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-[#0C0E12] p-2">
          <CyberHologram />
        </div>
      )}
    </div>
  )
}
