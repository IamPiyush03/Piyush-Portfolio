"use client"

import type React from "react"
import { useEffect, useState } from "react"

export function useCanRender3D() {
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) {
      setSupported(false)
      return
    }

    try {
      const canvas = document.createElement("canvas")
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
      setSupported(Boolean(gl))
    } catch {
      setSupported(false)
    }
  }, [])

  return supported
}

export function WebGLGuard({
  children,
  fallback = null,
}: {
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  const canRender = useCanRender3D()
  if (!canRender) return <>{fallback}</>
  return <>{children}</>
}
