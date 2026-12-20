"use client"

import dynamic from "next/dynamic"

export const LazyVoxelBackdrop = dynamic(
  () => import("@/components/3d/voxel-backdrop"),
  { ssr: false }
)

export const LazyTechVoxelUniverse = dynamic(
  () => import("@/components/3d/tech-voxel-universe"),
  {
    ssr: false,
    loading: () => (
      <div className="bg-surface border-2 border-border shadow-[6px_6px_0px_var(--shadow-ink)] mb-14 h-[380px] flex items-center justify-center font-pixel text-xs text-ink-muted">
        LOADING 3D TECH UNIVERSE...
      </div>
    ),
  }
)
