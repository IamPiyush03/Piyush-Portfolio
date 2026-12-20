"use client"

import { Suspense, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, useGLTF } from "@react-three/drei"
import { useTheme } from "next-themes"
import type * as THREE from "three"
import { WebGLGuard } from "@/components/3d/webgl-guard"
import { NormalizedGLB } from "@/components/3d/glb-model"

const HERO_MODELS = {
  crtMonitor: "/models/03_crt_monitor_beige.glb",
  homeComputer: "/models/21_home_computer_keyboard.glb",
  handheldBrick: "/models/19_handheld_game_brick.glb",
}

function AmbientPixelParticles({ color }: { color: string }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 36
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1
      arr[i * 3] = side * (3.2 + ((i * 17) % 40) / 10)
      arr[i * 3 + 1] = ((i * 23) % 64) / 10 - 3.2
      arr[i * 3 + 2] = -2.8 - ((i * 13) % 25) / 10
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.02
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.08}
        sizeAttenuation
        transparent
        opacity={0.7}
      />
    </points>
  )
}

function HeroRetroEnvironment() {
  const groupRef = useRef<THREE.Group>(null)
  const { resolvedTheme } = useTheme()
  const particleColor = resolvedTheme === "dark" ? "#7ce84b" : "#3b7ddd"

  useFrame((state) => {
    if (!groupRef.current) return
    const targetX = state.pointer.x * 0.16
    const targetY = state.pointer.y * 0.1
    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.035
    groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.035
  })

  return (
    <group ref={groupRef}>
      <Suspense fallback={null}>
        {/* Top-Left: Retro Handheld Game Brick */}
        <Float speed={1.0} rotationIntensity={0.22} floatIntensity={0.4}>
          <NormalizedGLB
            url={HERO_MODELS.handheldBrick}
            targetSize={1.35}
            position={[-5.7, 2.15, -3.2]}
            rotation={[0.2, 0.55, -0.12]}
          />
        </Float>

        {/* Bottom-Left: Retro Home Computer + Keyboard */}
        <Float speed={0.9} rotationIntensity={0.14} floatIntensity={0.32}>
          <NormalizedGLB
            url={HERO_MODELS.homeComputer}
            targetSize={1.75}
            position={[-5.8, -2.05, -2.9]}
            rotation={[0.22, 0.65, 0]}
          />
        </Float>

        {/* Top-Right: Beige CRT Monitor */}
        <Float speed={0.95} rotationIntensity={0.16} floatIntensity={0.38}>
          <NormalizedGLB
            url={HERO_MODELS.crtMonitor}
            targetSize={1.65}
            position={[5.8, 2.2, -3.2]}
            rotation={[0.18, -0.6, 0]}
          />
        </Float>
      </Suspense>

      <AmbientPixelParticles color={particleColor} />
    </group>
  )
}

useGLTF.preload(HERO_MODELS.handheldBrick)
useGLTF.preload(HERO_MODELS.homeComputer)
useGLTF.preload(HERO_MODELS.crtMonitor)

export default function VoxelBackdrop() {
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
          <directionalLight position={[5, 7, 5]} intensity={1.3} />
          <directionalLight position={[-5, -3, -4]} intensity={0.45} />
          <HeroRetroEnvironment />
        </Canvas>
      </div>
    </WebGLGuard>
  )
}
