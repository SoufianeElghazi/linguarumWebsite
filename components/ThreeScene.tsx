'use client'

import { useEffect, useRef } from 'react'

interface GlyphSpec {
  char: string
  script: 'latin' | 'arabic' | 'cjk' | 'cyrillic' | 'greek'
}

const GLYPHS: GlyphSpec[] = [
  { char: 'A', script: 'latin' },
  { char: 'É', script: 'latin' },
  { char: 'Ñ', script: 'latin' },
  { char: 'Ü', script: 'latin' },
  { char: 'ß', script: 'latin' },
  { char: 'Ç', script: 'latin' },
  { char: 'أ', script: 'arabic' },
  { char: 'ب', script: 'arabic' },
  { char: 'ل', script: 'arabic' },
  { char: 'م', script: 'arabic' },
  { char: 'ع', script: 'arabic' },
  { char: 'α', script: 'greek' },
  { char: 'β', script: 'greek' },
  { char: 'λ', script: 'greek' },
  { char: 'の', script: 'cjk' },
  { char: '中', script: 'cjk' },
  { char: '文', script: 'cjk' },
  { char: 'я', script: 'cyrillic' },
  { char: 'б', script: 'cyrillic' },
  { char: 'B', script: 'latin' },
  { char: 'G', script: 'latin' },
  { char: 'R', script: 'latin' },
  { char: 'à', script: 'latin' },
  { char: 'ê', script: 'latin' },
  { char: 'î', script: 'latin' },
]

const FONT_STACK: Record<GlyphSpec['script'], string> = {
  latin: '"Fraunces", Georgia, serif',
  arabic: '"Noto Naskh Arabic", serif',
  cjk: '"Noto Sans", sans-serif',
  cyrillic: '"Fraunces", Georgia, serif',
  greek: '"Fraunces", Georgia, serif',
}

export default function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: import('three').WebGLRenderer
    let animId: number

    const init = async () => {
      const THREE = await import('three')
      const mount = mountRef.current!
      const W = mount.offsetWidth
      const H = mount.offsetHeight
      const isCompact = W < 760

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(56, W / H, 0.1, 220)
      camera.position.set(0, 0.5, 26)

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(W, H)
      renderer.setClearColor(0x000000, 0)
      mount.appendChild(renderer.domElement)

      // ============ ABSTRACT LAYER: language-lattice globe ============
      // A wireframe geodesic sphere standing for "one connected system of
      // language" — abstract structure, not a literal map. Sits far behind
      // the glyphs so it reads as atmosphere, not a competing focal point.
      const latticeGroup = new THREE.Group()
      const latticeGeo = new THREE.IcosahedronGeometry(11, 2)
      const latticeMat = new THREE.MeshBasicMaterial({
        color: 0xd4af37,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      })
      const lattice = new THREE.Mesh(latticeGeo, latticeMat)
      latticeGroup.add(lattice)

      // A second, slightly larger counter-rotating shell in cobalt for depth
      const latticeGeo2 = new THREE.IcosahedronGeometry(13.5, 1)
      const latticeMat2 = new THREE.MeshBasicMaterial({
        color: 0x2d5180,
        wireframe: true,
        transparent: true,
        opacity: 0.06,
      })
      const lattice2 = new THREE.Mesh(latticeGeo2, latticeMat2)
      latticeGroup.add(lattice2)

      latticeGroup.position.set(2, -1, -38)
      scene.add(latticeGroup)

      // Slow-drifting points scattered within the lattice volume, evoking
      // constellation / data-node points without being literal stars
      // (FallingStars already owns the star motif).
      const nodeCount = isCompact ? 60 : 110
      const nodePositions = new Float32Array(nodeCount * 3)
      for (let i = 0; i < nodeCount; i++) {
        const r = 9 + Math.random() * 7
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        nodePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        nodePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        nodePositions[i * 3 + 2] = r * Math.cos(phi)
      }
      const nodeGeo = new THREE.BufferGeometry()
      nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3))
      const nodeMat = new THREE.PointsMaterial({
        color: 0xf0d98c,
        size: 0.09,
        transparent: true,
        opacity: 0.35,
        sizeAttenuation: true,
      })
      const nodePoints = new THREE.Points(nodeGeo, nodeMat)
      latticeGroup.add(nodePoints)

      // ============ GLYPH MEDALLIONS ============
      // Each glyph sits inside a thin engraved circular ring, echoing the
      // wax-seal / stamp motif used elsewhere in the brand (see the divider
      // stamp in app/page.tsx). Depth-of-field is faked by tying opacity and
      // scale to discrete distance bands from camera.

      interface Particle {
        mesh: import('three').Mesh
        baseOpacity: number
        vx: number
        vy: number
        vz: number
        rotSpeed: number
        floatOffset: number
        floatSpeed: number
        depthLayer: number
      }

      const particles: Particle[] = []

      const createMedallionTexture = (spec: GlyphSpec) => {
        const size = 256
        const cvs = document.createElement('canvas')
        cvs.width = size
        cvs.height = size
        const c = cvs.getContext('2d')!
        c.clearRect(0, 0, size, size)

        const cx = size / 2
        const cy = size / 2

        const glow = c.createRadialGradient(cx, cy, size * 0.18, cx, cy, size * 0.5)
        glow.addColorStop(0, 'rgba(212, 175, 55, 0.16)')
        glow.addColorStop(1, 'rgba(212, 175, 55, 0)')
        c.fillStyle = glow
        c.fillRect(0, 0, size, size)

        c.strokeStyle = 'rgba(212, 175, 55, 0.55)'
        c.lineWidth = 2.5
        c.beginPath()
        c.arc(cx, cy, size * 0.42, 0, Math.PI * 2)
        c.stroke()
        c.lineWidth = 1.2
        c.beginPath()
        c.arc(cx, cy, size * 0.36, 0, Math.PI * 2)
        c.stroke()

        c.font = `500 ${size * 0.4}px ${FONT_STACK[spec.script]}`
        c.textAlign = 'center'
        c.textBaseline = 'middle'

        const tGrad = c.createLinearGradient(0, size * 0.15, 0, size * 0.85)
        tGrad.addColorStop(0, 'rgba(255, 244, 196, 0.98)')
        tGrad.addColorStop(0.55, 'rgba(212, 175, 55, 0.92)')
        tGrad.addColorStop(1, 'rgba(166, 117, 30, 0.75)')
        c.fillStyle = tGrad
        c.fillText(spec.char, cx, cy + size * 0.02)

        const texture = new THREE.CanvasTexture(cvs)
        texture.anisotropy = 4
        return texture
      }

      const total = isCompact ? 16 : 26
      for (let i = 0; i < total; i++) {
        const spec = GLYPHS[i % GLYPHS.length]
        const tex = createMedallionTexture(spec)

        const geo = new THREE.PlaneGeometry(1.6, 1.6)
        const bandRoll = Math.random()
        const depthLayer = bandRoll < 0.2 ? 2 : bandRoll < 0.55 ? 1 : 0
        const zByLayer = [-30, -18, -6]
        const scaleByLayer = [0.55, 0.95, 1.5]
        const opacityByLayer = [0.16, 0.32, 0.5]

        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: opacityByLayer[depthLayer],
          depthWrite: false,
          side: THREE.DoubleSide,
        })

        const mesh = new THREE.Mesh(geo, mat)

        const theta = Math.random() * Math.PI * 2
        const spread = 13 + depthLayer * 2
        mesh.position.set(
          Math.cos(theta) * spread * (0.4 + Math.random() * 0.6),
          (Math.random() - 0.5) * 11,
          zByLayer[depthLayer] + (Math.random() - 0.5) * 4,
        )

        const scale = scaleByLayer[depthLayer] * (0.75 + Math.random() * 0.5)
        mesh.scale.setScalar(scale)
        mesh.rotation.z = (Math.random() - 0.5) * 0.3

        scene.add(mesh)

        particles.push({
          mesh,
          baseOpacity: opacityByLayer[depthLayer],
          vx: (Math.random() - 0.5) * 0.0035,
          vy: (Math.random() - 0.5) * 0.0022,
          vz: (Math.random() - 0.5) * 0.0012,
          rotSpeed: (Math.random() - 0.5) * 0.0025,
          floatOffset: Math.random() * Math.PI * 2,
          floatSpeed: 0.25 + Math.random() * 0.4,
          depthLayer,
        })
      }

      let mouseX = 0
      let mouseY = 0
      const onMouse = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2
      }
      if (!reduceMotion) window.addEventListener('mousemove', onMouse)

      const onResize = () => {
        const w = mount.offsetWidth
        const h = mount.offsetHeight
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', onResize)

      let t = 0
      const animate = () => {
        animId = requestAnimationFrame(animate)
        t += reduceMotion ? 0.0015 : 0.008

        camera.position.x += (mouseX * 1.6 - camera.position.x) * 0.02
        camera.position.y += (0.5 - mouseY * 1.0 - camera.position.y) * 0.02
        camera.lookAt(0, 0, -10)

        latticeGroup.rotation.y += 0.0009
        latticeGroup.rotation.x += 0.0003
        lattice2.rotation.y -= 0.0006

        particles.forEach((p) => {
          p.mesh.position.x += p.vx
          p.mesh.position.y += p.vy + Math.sin(t * p.floatSpeed + p.floatOffset) * 0.0035
          p.mesh.position.z += p.vz
          p.mesh.rotation.z += p.rotSpeed

          const mat = p.mesh.material as import('three').MeshBasicMaterial
          mat.opacity =
            p.baseOpacity * (0.75 + 0.25 * Math.sin(t * 0.7 + p.floatOffset))

          const boundX = 18
          const boundY = 9
          if (Math.abs(p.mesh.position.x) > boundX) p.vx *= -1
          if (Math.abs(p.mesh.position.y) > boundY) p.vy *= -1
          if (p.mesh.position.z > -3 || p.mesh.position.z < -34) p.vz *= -1
        })

        renderer.render(scene, camera)
      }

      animate()

      return () => {
        cancelAnimationFrame(animId)
        window.removeEventListener('mousemove', onMouse)
        window.removeEventListener('resize', onResize)
        latticeGeo.dispose()
        latticeMat.dispose()
        latticeGeo2.dispose()
        latticeMat2.dispose()
        nodeGeo.dispose()
        nodeMat.dispose()
        particles.forEach((p) => {
          p.mesh.geometry.dispose()
          ;(p.mesh.material as import('three').MeshBasicMaterial).map?.dispose()
          ;(p.mesh.material as import('three').MeshBasicMaterial).dispose()
        })
        renderer.dispose()
        if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
      }
    }

    let cleanup: (() => void) | undefined
    init().then((fn) => {
      cleanup = fn
    })

    return () => {
      if (cleanup) cleanup()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden',
      }}
    />
  )
}
