import * as THREE from "three"

export interface TechBadgeConfig {
  bg: string
  fg: string
  accent: string
  code: string
  pattern: "react" | "next" | "ts" | "node" | "mongo" | "pg" | "java" | "py" | "spring"
}

/**
 * Generates crisp 128x128 pixel-art technology logo textures
 * with NearestFilter so extruded 3D tiles stay sharp.
 */
export function createPixelLogoTexture(config: TechBadgeConfig): THREE.CanvasTexture {
  const size = 128
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")!

  ctx.imageSmoothingEnabled = false

  // Base fill
  ctx.fillStyle = config.bg
  ctx.fillRect(0, 0, size, size)

  // Neo-brutalist double pixel border
  ctx.strokeStyle = config.accent
  ctx.lineWidth = 6
  ctx.strokeRect(6, 6, size - 12, size - 12)

  // Pixel corner rivets
  ctx.fillStyle = config.fg
  ctx.fillRect(10, 10, 6, 6)
  ctx.fillRect(size - 16, 10, 6, 6)
  ctx.fillRect(10, size - 16, 6, 6)
  ctx.fillRect(size - 16, size - 16, 6, 6)

  // Recognizable pixel-art tech icon per technology
  ctx.fillStyle = config.accent
  if (config.pattern === "react") {
    // Pixel atom rings + core
    ctx.strokeStyle = config.accent
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.ellipse(64, 46, 32, 12, Math.PI / 5, 0, Math.PI * 2)
    ctx.stroke()
    ctx.beginPath()
    ctx.ellipse(64, 46, 32, 12, -Math.PI / 5, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = config.fg
    ctx.fillRect(58, 40, 12, 12)
  } else if (config.pattern === "next") {
    // Next.js N with diagonal
    ctx.fillStyle = config.fg
    ctx.fillRect(36, 24, 10, 44)
    ctx.fillRect(82, 24, 10, 44)
    ctx.fillRect(46, 30, 10, 10)
    ctx.fillRect(56, 40, 10, 10)
    ctx.fillRect(66, 50, 10, 10)
    ctx.fillStyle = config.accent
    ctx.fillRect(28, 72, 72, 4)
  } else if (config.pattern === "ts") {
    // TS top-right badge motif
    ctx.fillStyle = config.accent
    ctx.fillRect(26, 24, 76, 10)
    ctx.fillStyle = config.fg
    ctx.font = "bold 36px monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("TS", 64, 56)
  } else if (config.pattern === "node") {
    // Hexagonal JS/Node emblem
    ctx.strokeStyle = config.accent
    ctx.lineWidth = 6
    ctx.beginPath()
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2
      const px = 64 + Math.cos(a) * 26
      const py = 46 + Math.sin(a) * 26
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.closePath()
    ctx.stroke()
  } else if (config.pattern === "java") {
    // Pixel coffee cup + steam
    ctx.fillStyle = config.accent
    ctx.fillRect(46, 18, 6, 12)
    ctx.fillRect(61, 14, 6, 16)
    ctx.fillRect(76, 18, 6, 12)
    ctx.fillStyle = config.fg
    ctx.fillRect(40, 36, 44, 28)
    ctx.fillRect(84, 42, 10, 14)
    ctx.fillStyle = config.accent
    ctx.fillRect(34, 66, 56, 6)
  } else if (config.pattern === "spring") {
    // Power leaf / ring
    ctx.strokeStyle = config.accent
    ctx.lineWidth = 6
    ctx.strokeRect(40, 22, 48, 44)
    ctx.fillStyle = config.fg
    ctx.fillRect(58, 30, 12, 24)
  } else if (config.pattern === "pg") {
    // Stacked database discs
    ctx.fillStyle = config.accent
    ctx.fillRect(36, 22, 56, 12)
    ctx.fillRect(36, 38, 56, 12)
    ctx.fillRect(36, 54, 56, 12)
  } else if (config.pattern === "mongo") {
    // Pixel leaf
    ctx.fillStyle = config.accent
    ctx.fillRect(58, 18, 12, 44)
    ctx.fillRect(48, 28, 32, 24)
    ctx.fillStyle = config.fg
    ctx.fillRect(62, 24, 4, 44)
  } else if (config.pattern === "py") {
    // Dual interlocking blocks
    ctx.fillStyle = "#5899f5"
    ctx.fillRect(36, 22, 34, 22)
    ctx.fillStyle = "#ffd43b"
    ctx.fillRect(58, 46, 34, 22)
  }

  // Crisp pixel monogram at bottom
  ctx.fillStyle = config.fg
  ctx.font = "bold 24px monospace"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(config.code, size / 2, size * 0.8)

  const texture = new THREE.CanvasTexture(canvas)
  texture.magFilter = THREE.NearestFilter
  texture.minFilter = THREE.NearestFilter
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}
