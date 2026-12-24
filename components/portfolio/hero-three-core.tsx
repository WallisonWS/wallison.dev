"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { ExternalLink, Github, Sparkles, Terminal, RotateCcw } from "lucide-react"
import { FEATURED_PROJECTS, type PortfolioProject } from "@/lib/portfolio-data"
import CyberHologram from "@/components/portfolio/cyber-hologram"

interface HoverTooltip {
  x: number
  y: number
  title: string
  accent: string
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
      h: Math.max(320, container.clientHeight),
    })

    const initial = getSize()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(initial.w, initial.h, false)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, initial.w / initial.h, 0.1, 100)
    camera.position.set(0, 0.1, 7.2)

    // Studio three-point + mouse-reactive cursor light
    scene.add(new THREE.AmbientLight(0xe2e8f0, 0.65))

    const keyLight = new THREE.DirectionalLight(0x7dd3fc, 2.2)
    keyLight.position.set(4.5, 5.2, 5.5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xc084fc, 1.4)
    rimLight.position.set(-5.0, -3.5, 3.0)
    scene.add(rimLight)

    const mouseLight = new THREE.PointLight(0x38bdf8, 4.5, 16, 1.6)
    mouseLight.position.set(1.5, 1.5, 4.0)
    scene.add(mouseLight)

    // Sculpture hierarchy
    const root = new THREE.Group()
    scene.add(root)

    // Faceted obsidian core
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x11131a,
      metalness: 0.85,
      roughness: 0.2,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    root.add(coreMesh)

    // Precision inner wireframe shell
    const wireGeo = new THREE.IcosahedronGeometry(1.44, 1)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    root.add(wireMesh)

    // Crisp geodesic cyan cage
    const cageGeo = new THREE.IcosahedronGeometry(1.74, 0)
    const cageEdges = new THREE.EdgesGeometry(cageGeo)
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.48,
    })
    const cageLines = new THREE.LineSegments(cageEdges, cageMat)
    root.add(cageLines)

    // Dual architectural orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.26, 0.013, 14, 128)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xe4e4e7,
      transparent: true,
      opacity: 0.26,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.set(1.1, 0.38, 0)
    root.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(2.68, 0.01, 12, 128)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.set(-0.68, 0.85, 0.25)
    root.add(ring2)

    // Orbiting energy sparks around the core
    const sparkCount = 90
    const sparkPositions = new Float32Array(sparkCount * 3)
    for (let i = 0; i < sparkCount; i++) {
      const r = 1.9 + Math.random() * 1.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      sparkPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      sparkPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      sparkPositions[i * 3 + 2] = r * Math.cos(phi)
    }
    const sparksGeo = new THREE.BufferGeometry()
    sparksGeo.setAttribute("position", new THREE.BufferAttribute(sparkPositions, 3))
    const sparksMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.032,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const sparks = new THREE.Points(sparksGeo, sparksMat)
    root.add(sparks)

    // 4 Interactive 3D Project Nodes
    const nodeAngles = [0.35, 1.95, 3.55, 5.1]
    const interactiveNodes: Array<{
      project: PortfolioProject
      group: THREE.Group
      sphere: THREE.Mesh
      halo: THREE.Mesh
      connector: THREE.Line
    }> = []

    const disposableGeos: THREE.BufferGeometry[] = [
      coreGeo,
      wireGeo,
      cageGeo,
      cageEdges,
      ring1Geo,
      ring2Geo,
      sparksGeo,
    ]
    const disposableMats: THREE.Material[] = [
      coreMat,
      wireMat,
      cageMat,
      ring1Mat,
      ring2Mat,
      sparksMat,
    ]

    FEATURED_PROJECTS.forEach((project, idx) => {
      const accent = project.accent || "#38bdf8"
      const radius = idx % 2 === 0 ? 2.26 : 2.68
      const angle = nodeAngles[idx]
      const tilt = idx % 2 === 0 ? 0.45 : -0.52

      const group = new THREE.Group()
      const pos = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * Math.sin(tilt),
        Math.sin(angle) * radius * Math.cos(tilt)
      )
      group.position.copy(pos)

      const sphereGeo = new THREE.SphereGeometry(0.145, 24, 24)
      const sphereMat = new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.6,
        roughness: 0.15,
        metalness: 0.35,
      })
      const sphere = new THREE.Mesh(sphereGeo, sphereMat)
      sphere.userData = { projectId: project.id }

      const haloGeo = new THREE.RingGeometry(0.2, 0.24, 32)
      const haloMat = new THREE.MeshBasicMaterial({
        color: accent,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      })
      const halo = new THREE.Mesh(haloGeo, haloMat)

      group.add(sphere)
      group.add(halo)
      root.add(group)

      // Subtle glowing tether connecting node to core
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        pos,
      ])
      const lineMat = new THREE.LineBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0.18,
      })
      const connector = new THREE.Line(lineGeo, lineMat)
      root.add(connector)

      disposableGeos.push(sphereGeo, haloGeo, lineGeo)
      disposableMats.push(sphereMat, haloMat, lineMat)
      interactiveNodes.push({ project, group, sphere, halo, connector })
    })

    // Mouse / drag / raycaster state
    let isDragging = false
    let prevX = 0
    let prevY = 0
    let downPos = { x: 0, y: 0 }
    let targetRotX = 0.18
    let targetRotY = -0.25
    let localMouseX = 0
    let localMouseY = 0
    let hoveredNodeId: string | null = null

    resetOrbitRef.current = () => {
      targetRotX = 0.18
      targetRotY = -0.25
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
            accent: node.project.accent || "#38bdf8",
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
        targetRotY += 0.0028
      }

      // Smooth spring damping reacting directly to the mouse position
      root.rotation.y += (targetRotY + localMouseX * 0.35 - root.rotation.y) * 0.07
      root.rotation.x += (targetRotX - localMouseY * 0.25 - root.rotation.x) * 0.07

      // Dynamic mouse-tracking specular light on the 3D core
      mouseLight.position.x += (localMouseX * 4.2 - mouseLight.position.x) * 0.1
      mouseLight.position.y += (localMouseY * 3.4 - mouseLight.position.y) * 0.1

      coreMesh.rotation.y = t * 0.22
      coreMesh.rotation.x = Math.sin(t * 0.3) * 0.14
      wireMesh.rotation.y = -t * 0.14
      cageLines.rotation.z = t * 0.09
      ring1.rotation.z = t * 0.16
      ring2.rotation.z = -t * 0.12
      sparks.rotation.y = t * 0.06

      interactiveNodes.forEach((node) => {
        const isSelected = selectedIdRef.current === node.project.id
        const isHovered = hoveredNodeId === node.project.id
        const s = isHovered ? 1.75 : isSelected ? 1.5 : 1.0
        targetScaleVec.set(s, s, s)
        node.group.scale.lerp(targetScaleVec, 0.14)
        node.halo.lookAt(camera.position)

        const mat = node.connector.material as THREE.LineBasicMaterial
        mat.opacity = isSelected || isHovered ? 0.6 : 0.14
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
      disposableGeos.forEach((g) => g.dispose())
      disposableMats.forEach((m) => m.dispose())
      renderer.dispose()
    }
  }, [mode])

  return (
    <div className="w-full max-w-[500px] mx-auto flex flex-col gap-3">
      {/* Mode Switcher Bar */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center p-1 rounded-full bg-zinc-900/80 border border-white/10 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMode("3d")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
              mode === "3d"
                ? "bg-sky-500/20 text-sky-300 border border-sky-400/40 shadow-[0_0_16px_rgba(56,189,248,0.2)]"
                : "text-zinc-400 hover:text-white border border-transparent"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Núcleo 3D (Three.js)
          </button>
          <button
            type="button"
            onClick={() => setMode("console")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
              mode === "console"
                ? "bg-indigo-500/20 text-indigo-300 border border-indigo-400/40 shadow-[0_0_16px_rgba(129,140,248,0.2)]"
                : "text-zinc-400 hover:text-white border border-transparent"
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
            className="p-2 rounded-full bg-zinc-900/70 border border-white/10 text-zinc-400 hover:text-sky-300 hover:border-sky-400/40 transition-colors"
            aria-label="Resetar órbita 3D"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {mode === "3d" ? (
        <div className="rounded-2xl bg-zinc-950/75 border border-white/10 backdrop-blur-xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
          {/* Interactive 3D Viewport */}
          <div
            ref={containerRef}
            className="relative w-full h-[330px] sm:h-[360px] select-none"
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full block touch-none"
              aria-label="Cena interativa 3D em Three.js com os projetos em destaque"
            />

            {/* Top HUD telemetry */}
            <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-sky-300/90 bg-zinc-950/75 border border-sky-400/25 px-2.5 py-1 rounded-full backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                WebGL · Mouse Reactive
              </span>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-950/75 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-md">
                Arraste · Clique nos nós
              </span>
            </div>

            {/* 3D-Projected Hover Tooltip */}
            {hoveredTooltip && (
              <div
                className="absolute pointer-events-none z-20 -translate-x-1/2 -translate-y-full -mt-3 px-2.5 py-1 rounded-lg bg-zinc-950/95 border text-[11px] font-mono text-white shadow-xl whitespace-nowrap"
                style={{
                  left: hoveredTooltip.x,
                  top: hoveredTooltip.y,
                  borderColor: `${hoveredTooltip.accent}80`,
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                  style={{ backgroundColor: hoveredTooltip.accent }}
                />
                {hoveredTooltip.title}
              </div>
            )}
          </div>

          {/* Node selector pills */}
          <div className="px-4 pt-3 pb-2 border-t border-white/[0.07] flex flex-wrap gap-1.5 bg-zinc-950/90">
            {FEATURED_PROJECTS.map((proj) => {
              const active = proj.id === selectedProject.id
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono transition-all ${
                    active
                      ? "bg-white/10 text-white border border-white/25"
                      : "bg-white/[0.03] text-zinc-400 hover:text-zinc-200 border border-white/[0.06]"
                  }`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: proj.accent || "#38bdf8" }}
                  />
                  {proj.title}
                </button>
              )
            })}
          </div>

          {/* Active Node Inspector Card */}
          <div className="px-4 pb-4 pt-2 bg-zinc-950/90">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider"
                    style={{ color: selectedProject.accent || "#38bdf8" }}
                  >
                    DESTAQUE · {selectedProject.version || "LIVE"}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mt-1 line-clamp-2">
                  {selectedProject.summary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3">
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-medium transition-colors"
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
                Código-Fonte
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-zinc-950/75 border border-white/10 backdrop-blur-xl p-2 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
          <CyberHologram />
        </div>
      )}
    </div>
  )
}
