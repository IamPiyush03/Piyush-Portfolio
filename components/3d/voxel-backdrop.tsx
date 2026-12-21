"use client"

import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, useGLTF } from "@react-three/drei"
import { useTheme } from "next-themes"
import type * as THREE from "three"
import { WebGLGuard } from "@/components/3d/webgl-guard"
import { NormalizedGLB } from "@/components/3d/glb-model"

const HERO_MODELS = {
  crtMonitor: "/models/03_crt_monitor_beige.glb",
  homeComputer: "/models/21_home_computer_keyboard.glb",
}

function AmbientPixelParticles({ color, count }: { color: string; count: number }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1
      arr[i * 3] = side * (3.5 + ((i * 17) % 45) / 10)
      arr[i * 3 + 1] = ((i * 23) % 64) / 10 - 3.2
      arr[i * 3 + 2] = -3.2 - ((i * 13) % 25) / 10
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.018
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.075}
        sizeAttenuation
        transparent
        opacity={0.65}
      />
    </points>
  )
}

function HeroRetroEnvironment({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const { resolvedTheme } = useTheme()
  const particleColor = resolvedTheme === "dark" ? "#7ce84b" : "#3b7ddd"

  useFrame((state) => {
    if (!groupRef.current) return
    const factor = isMobile ? 0.06 : 0.14
    const targetX = state.pointer.x * factor
    const targetY = state.pointer.y * (factor * 0.65)
    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.035
    groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.035
  })

  // Hide heavy props on small mobile viewports to preserve typography whitespace
  if (isMobile) {
    return (
      <group ref={groupRef}>
        <AmbientPixelParticles color={particleColor} count={18} />
      </group>
    )
  }

  return (
    <group ref={groupRef}>
      <Suspense fallback={null}>
        {/* Top-Center Open Pocket (between left heading & PLAYER_01.EXE): CRT Monitor */}
        <Float speed={0.85} rotationIntensity={0.14} floatIntensity={0.28}>
          <NormalizedGLB
            url={HERO_MODELS.crtMonitor}
            targetSize={1.2}
            position={[0.5, 1.85, -3.0]}
            rotation={[0.16, -0.48, 0]}
          />
        </Float>

        {/* Bottom-Center Open Pocket (clear of CTA/Social links & PLAYER_01.EXE): Keyboard & Home Computer */}
        <Float speed={0.8} rotationIntensity={0.12} floatIntensity={0.25}>
          <NormalizedGLB
            url={HERO_MODELS.homeComputer}
            targetSize={1.3}
            position={[0.45, -1.95, -2.8]}
            rotation={[0.24, 0.42, 0]}
          />
        </Float>
      </Suspense>

      <AmbientPixelParticles color={particleColor} count={28} />
    </group>
  )
}

useGLTF.preload(HERO_MODELS.homeComputer)
useGLTF.preload(HERO_MODELS.crtMonitor)

export default function VoxelBackdrop() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  return (
    <WebGLGuard fallback={null}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-75 dark:opacity-65"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 7.8], fov: 44 }}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <ambientLight intensity={1.1} />
          <directionalLight position={[5, 7, 5]} intensity={1.25} />
          <directionalLight position={[-5, -3, -4]} intensity={0.45} />
          <HeroRetroEnvironment isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLGuard>
  )
}
