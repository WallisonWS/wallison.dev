"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"
import { ExternalLink, Github, Layers, Terminal, RotateCcw } from "lucide-react"
import { FEATURED_PROJECTS, type PortfolioProject } from "@/lib/portfolio-data"
import CyberHologram from "@/components/portfolio/cyber-hologram"

const PROJECT_THUMBS: Record<string, string> = {
  "headroom-shield": "/images/headroom-shield.jpg",
  "cloud-iam-zero-trust": "/images/cloud-iam-zero-trust.jpg",
  "aegis-llm-guard": "/images/aegis-llm-guard.jpg",
  "sre-osv-sentinel": "/images/sre-osv-sentinel.jpg",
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

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
    } catch {
      return
    }

    const getSize = () => ({
      w: Math.max(280, container.clientWidth),
      h: Math.max(300, container.clientHeight),
    })

    const initial = getSize()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(initial.w, initial.h, false)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, initial.w / initial.h, 0.1, 100)
    camera.position.set(0, 0.08, 7.1)

    // Physical studio HDR environment reflections (machined titanium & smoked crystal glass)
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = envTarget.texture

    // Cinema chiaroscuro lighting: warm tungsten key + cool skylight rim + mouse-following specular
    const warmKey = new THREE.DirectionalLight(0xffedd5, 2.4)
    warmKey.position.set(5.2, 4.8, 5.0)
    scene.add(warmKey)

    const coolRim = new THREE.DirectionalLight(0xbae6fd, 1.8)
    coolRim.position.set(-5.5, -2.5, 3.2)
    scene.add(coolRim)

    const mouseLight = new THREE.PointLight(0xfef3c7, 6.5, 16, 1.5)
    mouseLight.position.set(1.8, 1.4, 4.2)
    scene.add(mouseLight)

    const root = new THREE.Group()
    scene.add(root)

    // Inner machined brushed titanium core
    const coreGeo = new THREE.IcosahedronGeometry(1.06, 1)
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x18181b,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    root.add(coreMesh)

    // Outer optical smoked-glass refractive shell
    const glassGeo = new THREE.OctahedronGeometry(1.52, 1)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      metalness: 0.08,
      roughness: 0.07,
      transmission: 0.72,
      thickness: 1.4,
      ior: 1.52,
      transparent: true,
      opacity: 0.85,
      flatShading: true,
    })
    const glassMesh = new THREE.Mesh(glassGeo, glassMat)
    root.add(glassMesh)

    // Fine chamfered architectural wireframe edges
    const cageGeo = new THREE.IcosahedronGeometry(1.78, 0)
    const cageEdges = new THREE.EdgesGeometry(cageGeo)
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xe4e4e7,
      transparent: true,
      opacity: 0.24,
    })
    const cageLines = new THREE.LineSegments(cageEdges, cageMat)
    root.add(cageLines)

    // Precision machined metallic gyroscope rings
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xa1a1aa,
      metalness: 0.92,
      roughness: 0.22,
    })
    const ring1Geo = new THREE.TorusGeometry(2.22, 0.022, 16, 128)
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1)
    ring1.rotation.set(1.12, 0.4, 0)
    root.add(ring1)

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x52525b,
      metalness: 0.88,
      roughness: 0.26,
    })
    const ring2Geo = new THREE.TorusGeometry(2.62, 0.014, 14, 128)
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2)
    ring2.rotation.set(-0.68, 0.85, 0.25)
    root.add(ring2)

    // 4 Tactile Machined Project Nodes on orbit
    const nodeAngles = [0.35, 1.95, 3.55, 5.1]
    const nodeColors = ["#e4e4e7", "#93c5fd", "#d6d3d1", "#a7f3d0"]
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
      ring1Geo,
      ring2Geo,
    ]
    const disposableMats: THREE.Material[] = [
      coreMat,
      glassMat,
      cageMat,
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
        metalness: 0.78,
        roughness: 0.15,
        clearcoat: 1.0,
        emissive: tone,
        emissiveIntensity: 0.14,
      })
      const sphere = new THREE.Mesh(sphereGeo, sphereMat)
      sphere.userData = { projectId: project.id }

      const haloGeo = new THREE.RingGeometry(0.21, 0.235, 36)
      const haloMat = new THREE.MeshBasicMaterial({
        color: tone,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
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
        color: 0xe4e4e7,
        transparent: true,
        opacity: 0.14,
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

    const animate = () => {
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
        mat.opacity = isSelected || isHovered ? 0.5 : 0.12
      })

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      canvas.removeEventListener("pointerdown", onPointerDown)
      canvas.removeEventListener("pointermove", onPointerMove)
      canvas.removeEventListener("pointerup", onPointerUp)
      canvas.removeEventListener("pointerleave", onPointerLeave)
      envTarget.dispose()
      pmrem.dispose()
      disposableGeos.forEach((g) => g.dispose())
      disposableMats.forEach((m) => m.dispose())
      renderer.dispose()
    }
  }, [mode])

  const activeThumb = PROJECT_THUMBS[selectedProject.id]

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Mode Switcher Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center p-1 rounded-full bg-zinc-950/85 border border-white/10 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setMode("3d")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
              mode === "3d"
                ? "bg-white text-zinc-950 font-semibold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Escultura 3D
          </button>
          <button
            type="button"
            onClick={() => setMode("console")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
              mode === "console"
                ? "bg-white text-zinc-950 font-semibold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            Console CLI
          </button>
        </div>

        {mode === "3d" && (
          <button
            type="button"
            onClick={() => resetOrbitRef.current?.()}
            title="Resetar órbita 3D"
            className="p-2 rounded-full bg-zinc-950/80 border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-colors backdrop-blur-xl"
            aria-label="Resetar órbita 3D"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {mode === "3d" ? (
        <div className="rounded-2xl bg-zinc-950/80 border border-white/[0.1] backdrop-blur-2xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
          {/* Interactive Physical Glass & Titanium 3D Viewport */}
          <div
            ref={containerRef}
            className="relative w-full h-[310px] sm:h-[340px] select-none"
            style={{
              background:
                "radial-gradient(circle at 50% 44%, rgba(255,244,230,0.06) 0%, rgba(15,17,22,0.2) 55%, transparent 100%)",
            }}
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full block touch-none"
              aria-label="Cena interativa 3D em Three.js com materiais físicos de vidro e titânio"
            />

            <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-300 bg-zinc-950/75 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-200/90" />
                WebGL · Studio Reflections
              </span>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-950/75 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-md">
                Arraste · Clique nos nós
              </span>
            </div>

            {hoveredTooltip && (
              <div
                className="absolute pointer-events-none z-20 -translate-x-1/2 -translate-y-full -mt-3 px-2.5 py-1 rounded-lg bg-zinc-950/95 border border-white/20 text-[11px] font-mono text-white shadow-xl whitespace-nowrap"
                style={{ left: hoveredTooltip.x, top: hoveredTooltip.y }}
              >
                {hoveredTooltip.title}
              </div>
            )}
          </div>

          {/* Node selector pills */}
          <div className="px-4 pt-3 pb-2 border-t border-white/[0.08] flex flex-wrap gap-1.5 bg-zinc-950/90">
            {FEATURED_PROJECTS.map((proj) => {
              const active = proj.id === selectedProject.id
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-all ${
                    active
                      ? "bg-white text-zinc-950 font-semibold"
                      : "bg-white/[0.04] text-zinc-400 hover:text-zinc-200 border border-white/[0.07]"
                  }`}
                >
                  {proj.title}
                </button>
              )
            })}
          </div>

          {/* Editorial Active Project Preview with Real Photograph Thumbnail */}
          <div className="p-4 bg-zinc-950/95 flex gap-3.5 items-center">
            {activeThumb && (
              <div className="hidden sm:block w-24 h-20 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-zinc-900">
                <img
                  src={activeThumb}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover brightness-[0.94] contrast-[1.04]"
                />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white truncate">
                  {selectedProject.title}
                </h3>
                <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                  {selectedProject.version || "LIVE"}
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mt-1 line-clamp-2">
                {selectedProject.summary}
              </p>

              <div className="flex items-center gap-2 mt-2.5">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
                  >
                    Abrir Studio
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 text-xs font-medium transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  Código
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-zinc-950/85 border border-white/10 backdrop-blur-2xl p-2 shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
          <CyberHologram />
        </div>
      )}
    </div>
  )
}
