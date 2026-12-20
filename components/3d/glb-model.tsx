"use client"

import { useMemo } from "react"
import { useGLTF } from "@react-three/drei"
import * as THREE from "three"

interface NormalizedGLBProps {
  url: string
  targetSize?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
}

/**
 * Loads a GLB via Drei's useGLTF, clones it safely, centers its bounding box
 * at the origin, and scales it uniformly so its largest dimension == targetSize.
 */
export function NormalizedGLB({
  url,
  targetSize = 1.4,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: NormalizedGLBProps) {
  const { scene } = useGLTF(url)

  const { cloned, scale, offset } = useMemo(() => {
    const clone = scene.clone(true)
    const box = new THREE.Box3().setFromObject(clone)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)

    const maxDim = Math.max(size.x, size.y, size.z) || 1
    const s = targetSize / maxDim

    return {
      cloned: clone,
      scale: s,
      offset: new THREE.Vector3(-center.x * s, -center.y * s, -center.z * s),
    }
  }, [scene, targetSize])

  return (
    <group position={position} rotation={rotation}>
      <primitive object={cloned} scale={scale} position={[offset.x, offset.y, offset.z]} />
    </group>
  )
}
