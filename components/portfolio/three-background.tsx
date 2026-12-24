"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

/**
 * Full-viewport mouse-reactive Three.js WebGL spatial background.
 * Features:
 * - Mouse-attracted 3D particle constellation with dynamic energy lines near cursor
 * - Real-time mouse-tracking PointLight illuminating background architectural geometry
 * - Scroll-coupled Z-depth parallax with smooth spring damping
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
    scene.fog = new THREE.FogExp2(0x06070b, 0.045)

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 12)

    // Lighting with mouse-following specular point light
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.35))

    const cursorLight = new THREE.PointLight(0x38bdf8, 5.5, 22, 1.5)
    cursorLight.position.set(0, 0, 5)
    scene.add(cursorLight)

    const accentLight = new THREE.PointLight(0x818cf8, 3.0, 26, 1.6)
    accentLight.position.set(-7, 4, 2)
    scene.add(accentLight)

    // Subtle deep-background architectural wireframe sculptures
    const ambientGroup = new THREE.Group()
    scene.add(ambientGroup)

    const floatGeo1 = new THREE.IcosahedronGeometry(2.4, 0)
    const floatEdges1 = new THREE.EdgesGeometry(floatGeo1)
    const floatMat1 = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.08,
    })
    const floatMesh1 = new THREE.LineSegments(floatEdges1, floatMat1)
    floatMesh1.position.set(-7.5, 3.2, -5.5)
    ambientGroup.add(floatMesh1)

    const floatGeo2 = new THREE.OctahedronGeometry(2.0, 0)
    const floatEdges2 = new THREE.EdgesGeometry(floatGeo2)
    const floatMat2 = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.08,
    })
    const floatMesh2 = new THREE.LineSegments(floatEdges2, floatMat2)
    floatMesh2.position.set(8.2, -3.6, -6.2)
    ambientGroup.add(floatMesh2)

    // Interactive particle starfield
    const PARTICLE_COUNT = window.innerWidth < 768 ? 160 : 300
    const basePositions = new Float32Array(PARTICLE_COUNT * 3)
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const speeds = new Float32Array(PARTICLE_COUNT)

    const palette = [
      new THREE.Color(0x38bdf8), // sky
      new THREE.Color(0x818cf8), // indigo
      new THREE.Color(0x34d399), // emerald
      new THREE.Color(0xe2e8f0), // slate-200
    ]

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 26
      const y = (Math.random() - 0.5) * 16
      const z = (Math.random() - 0.5) * 12 - 2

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

      speeds[i] = 0.25 + Math.random() * 0.65
    }

    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3))

    const particlesMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particleField = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particleField)

    // Dynamic magnetic connection lines radiating from mouse cursor to nearby 3D particles
    const MAX_LINKS = 42
    const linkPositions = new Float32Array(MAX_LINKS * 2 * 3)
    const linkGeo = new THREE.BufferGeometry()
    linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPositions, 3))
    linkGeo.setDrawRange(0, 0)

    const linkMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const cursorLinks = new THREE.LineSegments(linkGeo, linkMat)
    scene.add(cursorLinks)

    // Subtle 3D cursor halo mesh in world space
    const haloGeo = new THREE.RingGeometry(0.14, 0.2, 32)
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const cursorHalo = new THREE.Mesh(haloGeo, haloMat)
    cursorHalo.position.set(0, 0, 2.5)
    scene.add(cursorHalo)

    // Mouse & scroll state
    const targetMouse = { x: 0, y: 0 }
    const smoothMouse = { x: 0, y: 0 }
    const cursorWorld = new THREE.Vector3(0, 0, 2.5)
    const raycaster = new THREE.Raycaster()
    const pointerNDC = new THREE.Vector2(0, 0)
    const cursorPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.5)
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

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.065
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.065

      // Smooth camera parallax reacting to mouse + scroll
      camera.position.x += (smoothMouse.x * 0.9 - camera.position.x) * 0.04
      camera.position.y +=
        (smoothMouse.y * 0.55 - scrollProgress * 2.2 - camera.position.y) * 0.04
      camera.lookAt(0, -scrollProgress * 1.4, -2)

      // Unproject smooth mouse onto z=2.5 plane for 3D light + magnetic particles
      pointerNDC.set(smoothMouse.x, smoothMouse.y)
      raycaster.setFromCamera(pointerNDC, camera)
      raycaster.ray.intersectPlane(cursorPlane, cursorWorld)

      cursorLight.position.lerp(
        new THREE.Vector3(cursorWorld.x, cursorWorld.y, 4.5),
        0.12
      )
      cursorHalo.position.lerp(cursorWorld, 0.14)
      cursorHalo.rotation.z = t * 0.6
      haloMat.opacity = pointerActive ? 0.2 : 0.0

      // Gentle drift of architectural background wireframes
      floatMesh1.rotation.x = t * 0.07 + smoothMouse.y * 0.25
      floatMesh1.rotation.y = t * 0.1 + smoothMouse.x * 0.25
      floatMesh2.rotation.x = -t * 0.08 + smoothMouse.y * 0.2
      floatMesh2.rotation.y = -t * 0.06 + smoothMouse.x * 0.2

      // Update particle magnetic reaction + dynamic cursor links
      const posAttr = particlesGeo.getAttribute("position") as THREE.BufferAttribute
      const posArr = posAttr.array as Float32Array
      let linkCount = 0

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3
        const bx = basePositions[i3]
        const by = basePositions[i3 + 1]
        const bz = basePositions[i3 + 2]

        // Organic floating wave
        let px = bx + Math.sin(t * 0.35 * speeds[i] + i) * 0.22
        let py = by + Math.cos(t * 0.3 * speeds[i] + i * 0.7) * 0.22
        let pz = bz

        // Mouse gravitational attraction + subtle lift
        if (pointerActive) {
          const dx = cursorWorld.x - px
          const dy = cursorWorld.y - py
          const distSq = dx * dx + dy * dy
          const radiusSq = 18.0
          if (distSq < radiusSq && distSq > 0.01) {
            const influence = (1 - distSq / radiusSq) * 0.65
            px += dx * influence * 0.32
            py += dy * influence * 0.32
            pz += influence * 1.1

            if (linkCount < MAX_LINKS && distSq < 11.5) {
              const lIdx = linkCount * 6
              linkPositions[lIdx] = cursorWorld.x
              linkPositions[lIdx + 1] = cursorWorld.y
              linkPositions[lIdx + 2] = cursorWorld.z - 0.5
              linkPositions[lIdx + 3] = px
              linkPositions[lIdx + 4] = py
              linkPositions[lIdx + 5] = pz
              linkCount++
            }
          }
        }

        posArr[i3] += (px - posArr[i3]) * 0.1
        posArr[i3 + 1] += (py - posArr[i3 + 1]) * 0.1
        posArr[i3 + 2] += (pz - posArr[i3 + 2]) * 0.1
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
      floatGeo1.dispose()
      floatEdges1.dispose()
      floatMat1.dispose()
      floatGeo2.dispose()
      floatEdges2.dispose()
      floatMat2.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      linkGeo.dispose()
      linkMat.dispose()
      haloGeo.dispose()
      haloMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural grid & ambient glow behind WebGL */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 28%, rgba(56, 189, 248, 0.09) 0%, transparent 48%), radial-gradient(circle at 18% 76%, rgba(129, 140, 248, 0.08) 0%, transparent 45%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(circle at center, black 35%, transparent 92%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 35%, transparent 92%)",
        }}
      />
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  )
}
