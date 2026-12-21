"use client"

import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Edges, Float, Html, OrbitControls, useGLTF } from "@react-three/drei"
import { useTheme } from "next-themes"
import type * as THREE from "three"
import { createPixelLogoTexture, type TechBadgeConfig } from "@/components/3d/pixel-textures"
import { WebGLGuard } from "@/components/3d/webgl-guard"
import { NormalizedGLB } from "@/components/3d/glb-model"

const ARCADE_MODEL = "/models/20_arcade_cabinet.glb"

interface TechEcosystemItem {
  id: string
  label: string
  category: "Frontend" | "Backend" | "Database"
  summary: string
  position: [number, number, number]
  badge: TechBadgeConfig
}

const TECH_ECOSYSTEM: TechEcosystemItem[] = [
  // FRONTEND GROUP (Left / Upper-Mid Spatial Tier)
  {
    id: "react",
    label: "React",
    category: "Frontend",
    summary: "Component architecture, hooks, state management & interactive UIs.",
    position: [-3.3, 0.55, -1.55],
    badge: { bg: "#17324d", fg: "#ffffff", accent: "#3b7ddd", code: "REACT", pattern: "react" },
  },
  {
    id: "nextjs",
    label: "Next.js",
    category: "Frontend",
    summary: "App Router, Server Components, SSR/SSG & image/bundle optimization.",
    position: [-1.75, 0.95, -2.55],
    badge: { bg: "#182115", fg: "#ffffff", accent: "#7ce84b", code: "NEXT", pattern: "next" },
  },
  {
    id: "typescript",
    label: "TypeScript",
    category: "Frontend",
    summary: "End-to-end type safety across React, Next.js & Node.js APIs.",
    position: [-3.6, -0.1, 0.75],
    badge: { bg: "#2758a3", fg: "#ffffff", accent: "#ffd43b", code: "TS", pattern: "ts" },
  },

  // BACKEND GROUP (Right / Upper-Mid Spatial Tier)
  {
    id: "python",
    label: "Python",
    category: "Backend",
    summary: "Django REST (DRF), Celery async pipelines & AI/ML integrations.",
    position: [0.85, 0.95, -2.65],
    badge: { bg: "#2758a3", fg: "#ffd43b", accent: "#ffd43b", code: "PYTHON", pattern: "py" },
  },
  {
    id: "nodejs",
    label: "Node.js",
    category: "Backend",
    summary: "Scalable REST APIs, JWT auth, rate limiting & Express services.",
    position: [2.95, 0.65, -1.55],
    badge: { bg: "#1e3a0f", fg: "#ffffff", accent: "#7ce84b", code: "NODE", pattern: "node" },
  },
  {
    id: "java",
    label: "Java",
    category: "Backend",
    summary: "Object-oriented enterprise backend development & product engineering.",
    position: [3.65, 0.1, 0.35],
    badge: { bg: "#7a2e14", fg: "#ffffff", accent: "#ff6b35", code: "JAVA", pattern: "java" },
  },
  {
    id: "springboot",
    label: "Spring Boot",
    category: "Backend",
    summary: "Production Java services, REST endpoints & enterprise APIs at TCS.",
    position: [2.35, -0.25, 2.1],
    badge: { bg: "#1e3a0f", fg: "#ffffff", accent: "#7ce84b", code: "SPRING", pattern: "spring" },
  },

  // DATABASE GROUP (Front-Center / Lower Spatial Tier)
  {
    id: "postgresql",
    label: "PostgreSQL",
    category: "Database",
    summary: "Relational schema design, indexing & optimized production queries.",
    position: [-1.55, -0.35, 2.55],
    badge: { bg: "#224a82", fg: "#ffffff", accent: "#5899f5", code: "PGSQL", pattern: "pg" },
  },
  {
    id: "mongodb",
    label: "MongoDB",
    category: "Database",
    summary: "Document modeling, aggregation pipelines & MERN Atlas deployments.",
    position: [0.45, -0.45, 2.75],
    badge: { bg: "#1b3d17", fg: "#ffffff", accent: "#7ce84b", code: "MONGO", pattern: "mongo" },
  },
]

function FullStackCenterpiece({
  edgeColor,
  pcbColor,
}: {
  edgeColor: string
  pcbColor: string
}) {
  return (
    <group position={[0, -0.25, 0]}>
      {/* Central Stepped Platform */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.3, 0.24, 2.3]} />
        <meshStandardMaterial color={pcbColor} roughness={0.65} />
        <Edges color={edgeColor} lineWidth={1.7} />
      </mesh>

      {/* Restored 3D Arcade Cabinet Asset */}
      <Suspense fallback={null}>
        <NormalizedGLB
          url={ARCADE_MODEL}
          targetSize={2.35}
          position={[0, 1.28, 0]}
          rotation={[0, 0.35, 0]}
        />
      </Suspense>
    </group>
  )
}

function TechTile({
  item,
  edgeColor,
  platformColor,
  selected,
  onSelect,
  isMobile,
}: {
  item: TechEcosystemItem
  edgeColor: string
  platformColor: string
  selected: boolean
  onSelect: (item: TechEcosystemItem) => void
  isMobile: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const texture = useMemo(() => createPixelLogoTexture(item.badge), [item.badge])
  const [baseX, baseY, baseZ] = item.position

  // Face slightly inward toward the central camera angle
  const yaw = Math.atan2(-baseX, 8 - baseZ) * 0.45

  useFrame(() => {
    if (!groupRef.current) return
    const targetY = baseY + (selected ? 0.28 : hovered ? 0.16 : 0)
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.1
  })

  return (
    <Float
      speed={isMobile ? 0.5 : 0.9}
      rotationIntensity={isMobile ? 0.02 : 0.04}
      floatIntensity={isMobile ? 0.08 : 0.16}
    >
      <group
        ref={groupRef}
        position={[baseX, baseY, baseZ]}
        rotation={[0, yaw, 0]}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = "pointer"
          onSelect(item)
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = "auto"
        }}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(item)
        }}
      >
        {/* Consistent Stepped Voxel Pedestal (+30% scale) */}
        <mesh position={[0, -0.14, 0]}>
          <boxGeometry args={[1.56, 0.24, 1.05]} />
          <meshStandardMaterial
            color={selected ? "#ff6b35" : platformColor}
            roughness={0.65}
          />
          <Edges color={edgeColor} lineWidth={1.6} />
        </mesh>

        {/* Extruded Pixel-Art Tech Logo Tile (+30% scale) */}
        <mesh position={[0, 0.64, 0]}>
          <boxGeometry args={[1.24, 1.24, 0.3]} />
          <meshStandardMaterial map={texture} roughness={0.42} />
          <Edges color={edgeColor} lineWidth={1.7} />
        </mesh>

        {/* Consistent Screen-Space HTML Label */}
        <Html
          center
          zIndexRange={[10, 0]}
          position={[0, 1.56, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div
            className={`px-2.5 py-1 min-w-[78px] text-center border-2 font-pixel text-[9px] leading-none whitespace-nowrap shadow-[2px_2px_0px_#1e3a0f] transition-colors duration-150 ${
              selected || hovered
                ? "bg-[#ff6b35] text-white border-[#1e3a0f]"
                : "bg-[#f5f5dc] text-[#1e3a0f] border-[#1e3a0f]"
            }`}
          >
            {item.label}
          </div>
        </Html>
      </group>
    </Float>
  )
}

function TechEcosystemFallback({
  selected,
  onSelect,
}: {
  selected: TechEcosystemItem
  onSelect: (item: TechEcosystemItem) => void
}) {
  return (
    <div className="p-6 grid grid-cols-3 gap-3">
      {TECH_ECOSYSTEM.map((item) => {
        const active = selected.id === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            className={`p-3 border-2 border-border font-pixel text-[10px] text-left shadow-[3px_3px_0px_var(--shadow-ink)] ${
              active
                ? "bg-vibrant-orange text-white"
                : "bg-surface-alt text-dark-green"
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

function ResponsiveCamera({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree()

  useEffect(() => {
    if (isMobile) {
      camera.position.set(0, 6.2, 13.8)
    } else {
      camera.position.set(0, 4.4, 9.2)
    }
    camera.updateProjectionMatrix()
  }, [camera, isMobile])

  return null
}

useGLTF.preload(ARCADE_MODEL)

export default function TechVoxelUniverse() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const edgeColor = isDark ? "#7ce84b" : "#1e3a0f"
  const platformColor = isDark ? "#1c2a17" : "#2d5016"
  const [selected, setSelected] = useState<TechEcosystemItem>(TECH_ECOSYSTEM[5])
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  return (
    <div className="bg-surface border-2 border-border shadow-[6px_6px_0px_var(--shadow-ink)] mb-14 overflow-hidden">
      {/* Retro Window Bar */}
      <div className="pixel-window-bar flex-wrap gap-2">
        <span className="text-dark-green">TECH_UNIVERSE_3D.EXE</span>
        <span className="text-ink-muted font-mono text-[11px] hidden sm:inline">
          Drag to orbit • Hover or click any tech
        </span>
        <span className="text-ink-muted font-mono text-[10px] sm:hidden">
          Drag • Tap
        </span>
      </div>

      {/* 3D Ecosystem Stage */}
      <WebGLGuard
        fallback={
          <TechEcosystemFallback selected={selected} onSelect={setSelected} />
        }
      >
        <div className="relative z-0 h-[400px] sm:h-[460px] w-full pixel-grid overflow-hidden">
          <Canvas
            dpr={[1, 1.5]}
            camera={{
              position: isMobile ? [0, 5.2, 11.8] : [0, 4.4, 9.2],
              fov: 40,
            }}
            gl={{ alpha: true, antialias: true }}
          >
            <ambientLight intensity={1.1} />
            <directionalLight position={[6, 10, 6]} intensity={1.2} />
            <directionalLight position={[-6, 4, -4]} intensity={0.45} />
            <ResponsiveCamera isMobile={isMobile} />

            <group position={[0, -0.1, 0]}>
              <FullStackCenterpiece
                edgeColor={edgeColor}
                pcbColor={platformColor}
              />

              {TECH_ECOSYSTEM.map((item) => (
                <TechTile
                  key={item.id}
                  item={item}
                  edgeColor={edgeColor}
                  platformColor={platformColor}
                  selected={selected.id === item.id}
                  onSelect={setSelected}
                  isMobile={isMobile}
                />
              ))}
            </group>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.08}
              minPolarAngle={Math.PI / 5}
              maxPolarAngle={Math.PI / 2.35}
              autoRotate
              autoRotateSpeed={isMobile ? 0.2 : 0.35}
            />
          </Canvas>
        </div>
      </WebGLGuard>

      {/* Fixed Information Panel */}
      <div className="border-t-2 border-border bg-surface-alt p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div key={selected.id} className="space-y-1.5 skill-reveal">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-1 bg-vibrant-orange text-white border border-border font-pixel text-[10px] leading-none">
              {selected.category.toUpperCase()}
            </span>
            <h3 className="font-pixel text-sm sm:text-base text-dark-green">
              {selected.label}
            </h3>
          </div>
          <p className="font-mono text-xs sm:text-sm text-ink-muted">
            {selected.summary}
          </p>
        </div>

        {/* Quick-select pills */}
        <div className="flex flex-wrap gap-1.5 md:max-w-sm md:justify-end">
          {TECH_ECOSYSTEM.map((item) => {
            const active = selected.id === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`px-2 py-1 border border-border font-mono text-xs transition-colors cursor-pointer ${
                  active
                    ? "bg-lime-green text-[#1e3a0f] font-semibold"
                    : "bg-surface text-dark-green hover:bg-vibrant-orange hover:text-white"
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
