"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

function createSoftBokehTexture(): THREE.CanvasTexture {
  const size = 64
  const c = document.createElement("canvas")
  c.width = size
  c.height = size
  const ctx = c.getContext("2d")
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    )
    grad.addColorStop(0, "rgba(255, 255, 255, 1)")
    grad.addColorStop(0.35, "rgba(235, 240, 248, 0.6)")
    grad.addColorStop(0.7, "rgba(180, 195, 215, 0.14)")
    grad.addColorStop(1, "rgba(0, 0, 0, 0)")
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

/**
 * Full-viewport mouse-reactive Three.js atmospheric depth field.
 * Uses soft optical bokeh dust motes, warm/cool specular cursor light, and delicate silver filaments.
 */
export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x06070a, 0.04)

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 11.5)

    // Cinema optical bokeh dust particles
    const PARTICLE_COUNT = window.innerWidth < 768 ? 140 : 280
    const basePositions = new Float32Array(PARTICLE_COUNT * 3)
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const speeds = new Float32Array(PARTICLE_COUNT)

    // Restrained cinema palette: warm tungsten gold, soft silver, cool slate-ice
    const palette = [
      new THREE.Color(0xf5e6d3), // warm tungsten dust
      new THREE.Color(0xe2e8f0), // silver white
      new THREE.Color(0x94a3b8), // cool architectural slate
      new THREE.Color(0xbae6fd), // subtle sky highlight
    ]

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 26
      const y = (Math.random() - 0.5) * 16
      const z = (Math.random() - 0.5) * 11 - 1.5

      basePositions[i * 3] = x
      basePositions[i * 3 + 1] = y
      basePositions[i * 3 + 2] = z

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      const c = palette[i % palette.length]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b

      speeds[i] = 0.2 + Math.random() * 0.55
    }

    const bokehTex = createSoftBokehTexture()
    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3))

    const particlesMat = new THREE.PointsMaterial({
      size: 0.24,
      map: bokehTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particleField = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particleField)

    // Delicate silver-warm filaments connecting nearby particles to the mouse cursor
    const MAX_LINKS = 36
    const linkPositions = new Float32Array(MAX_LINKS * 2 * 3)
    const linkGeo = new THREE.BufferGeometry()
    linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPositions, 3))
    linkGeo.setDrawRange(0, 0)

    const linkMat = new THREE.LineBasicMaterial({
      color: 0xd6d3d1,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const cursorLinks = new THREE.LineSegments(linkGeo, linkMat)
    scene.add(cursorLinks)

    const targetMouse = { x: 0, y: 0 }
    const smoothMouse = { x: 0, y: 0 }
    const cursorWorld = new THREE.Vector3(0, 0, 2.2)
    const raycaster = new THREE.Raycaster()
    const pointerNDC = new THREE.Vector2(0, 0)
    const cursorPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.2)
    let scrollProgress = 0
    let pointerActive = false

    const handlePointerMove = (e: PointerEvent) => {
      pointerActive = true
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      )
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleResize)

    const clock = new THREE.Clock()
    let rafId = 0

    const animate = () => {
      const t = clock.getElapsedTime()

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.055
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.055

      camera.position.x += (smoothMouse.x * 0.75 - camera.position.x) * 0.04
      camera.position.y +=
        (smoothMouse.y * 0.45 - scrollProgress * 1.8 - camera.position.y) * 0.04
      camera.lookAt(0, -scrollProgress * 1.2, -2)

      pointerNDC.set(smoothMouse.x, smoothMouse.y)
      raycaster.setFromCamera(pointerNDC, camera)
      raycaster.ray.intersectPlane(cursorPlane, cursorWorld)

      const posAttr = particlesGeo.getAttribute("position") as THREE.BufferAttribute
      const posArr = posAttr.array as Float32Array
      let linkCount = 0

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3
        let px = basePositions[i3] + Math.sin(t * 0.28 * speeds[i] + i) * 0.26
        let py = basePositions[i3 + 1] + Math.cos(t * 0.24 * speeds[i] + i * 0.7) * 0.26
        let pz = basePositions[i3 + 2]

        if (pointerActive) {
          const dx = cursorWorld.x - px
          const dy = cursorWorld.y - py
          const distSq = dx * dx + dy * dy
          if (distSq < 18.0 && distSq > 0.02) {
            const influence = (1 - distSq / 18.0) * 0.65
            px += dx * influence * 0.28
            py += dy * influence * 0.28
            pz += influence * 1.0

            if (linkCount < MAX_LINKS && distSq < 10.5) {
              const lIdx = linkCount * 6
              linkPositions[lIdx] = cursorWorld.x
              linkPositions[lIdx + 1] = cursorWorld.y
              linkPositions[lIdx + 2] = cursorWorld.z - 0.6
              linkPositions[lIdx + 3] = px
              linkPositions[lIdx + 4] = py
              linkPositions[lIdx + 5] = pz
              linkCount++
            }
          }
        }

        posArr[i3] += (px - posArr[i3]) * 0.085
        posArr[i3 + 1] += (py - posArr[i3 + 1]) * 0.085
        posArr[i3 + 2] += (pz - posArr[i3 + 2]) * 0.085
      }

      posAttr.needsUpdate = true
      const linkAttr = linkGeo.getAttribute("position") as THREE.BufferAttribute
      linkAttr.needsUpdate = true
      linkGeo.setDrawRange(0, linkCount * 2)

      renderer.render(scene, camera)
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
      bokehTex.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      linkGeo.dispose()
      linkMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle 35mm cinema film grain */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
