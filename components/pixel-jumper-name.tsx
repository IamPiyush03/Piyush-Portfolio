"use client"

import { useEffect, useRef, useState } from "react"

type Pose = "run1" | "run2" | "jump" | "idle"

function MiniHeroSprite({
  pose,
  facing = 1,
  opacity = 1,
  scale = 1,
}: {
  pose: Pose
  facing?: 1 | -1
  opacity?: number
  scale?: number
}) {
  const isJump = pose === "jump"
  const isRun2 = pose === "run2"

  return (
    <svg
      width="32"
      height="36"
      viewBox="0 0 16 18"
      shapeRendering="crispEdges"
      style={{
        transform: `scaleX(${facing}) scale(${scale})`,
        opacity,
        transition: "opacity 120ms steps(2), transform 120ms steps(2)",
      }}
      className="drop-shadow-[2px_2px_0px_#1e3a0f]"
      aria-hidden="true"
    >
      {/* Hair (Dark brown swept) */}
      <rect x="4" y="1" width="8" height="2" fill="#5a2d14" />
      <rect x="3" y="2" width="2" height="2" fill="#5a2d14" />
      <rect x="11" y="2" width="2" height="1" fill="#733b1d" />
      <rect x="5" y="1" width="5" height="1" fill="#733b1d" />

      {/* Face */}
      <rect x="4" y="3" width="8" height="4" fill="#e8a872" />
      {/* Eyes */}
      <rect x="7" y="4" width="1" height="2" fill="#1e140e" />
      <rect x="10" y="4" width="1" height="2" fill="#1e140e" />

      {/* Charcoal Jacket + Rust-Orange Inner Shirt */}
      <rect x="3" y="7" width="10" height="5" fill="#3a3a32" />
      <rect x="6" y="7" width="4" height="5" fill="#ff6b35" />

      {/* Arms */}
      {isJump ? (
        <>
          {/* Mario raised fist */}
          <rect x="12" y="4" width="2" height="4" fill="#3a3a32" />
          <rect x="12" y="3" width="2" height="1" fill="#e8a872" />
          <rect x="2" y="8" width="2" height="3" fill="#3a3a32" />
          <rect x="2" y="11" width="2" height="1" fill="#e8a872" />
        </>
      ) : isRun2 ? (
        <>
          <rect x="2" y="7" width="2" height="3" fill="#3a3a32" />
          <rect x="12" y="8" width="2" height="3" fill="#3a3a32" />
          <rect x="12" y="11" width="2" height="1" fill="#e8a872" />
        </>
      ) : (
        <>
          <rect x="2" y="8" width="2" height="3" fill="#3a3a32" />
          <rect x="2" y="11" width="2" height="1" fill="#e8a872" />
          <rect x="12" y="7" width="2" height="3" fill="#3a3a32" />
        </>
      )}

      {/* Legs & Boots */}
      {isJump ? (
        <>
          <rect x="4" y="12" width="3" height="3" fill="#262620" />
          <rect x="9" y="11" width="3" height="3" fill="#262620" />
          <rect x="3" y="15" width="4" height="2" fill="#1e140e" />
          <rect x="9" y="14" width="4" height="2" fill="#1e140e" />
        </>
      ) : isRun2 ? (
        <>
          <rect x="3" y="12" width="3" height="3" fill="#262620" />
          <rect x="10" y="12" width="3" height="2" fill="#262620" />
          <rect x="2" y="15" width="4" height="2" fill="#1e140e" />
          <rect x="10" y="14" width="4" height="2" fill="#1e140e" />
        </>
      ) : (
        <>
          <rect x="5" y="12" width="2" height="4" fill="#262620" />
          <rect x="9" y="12" width="2" height="4" fill="#262620" />
          <rect x="4" y="16" width="3" height="2" fill="#1e140e" />
          <rect x="9" y="16" width="3" height="2" fill="#1e140e" />
        </>
      )}
    </svg>
  )
}

const LINE_1 = "PIYUSH".split("")
const LINE_2 = "DHONDGE".split("")

export function PixelJumperName() {
  const containerRef = useRef<HTMLHeadingElement>(null)
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([])

  const [spritePos, setSpritePos] = useState({ x: 0, y: -36, visible: false })
  const [pose, setPose] = useState<Pose>("idle")
  const [facing, setFacing] = useState<1 | -1>(1)
  const [teleportState, setTeleportState] = useState<{
    opacity: number
    scale: number
    spark: string | null
    sparkX: number
    sparkY: number
  }>({
    opacity: 1,
    scale: 1,
    spark: null,
    sparkX: 0,
    sparkY: 0,
  })
  const [bouncedIndex, setBouncedIndex] = useState<number | null>(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const getLetterTopCenter = (idx: number) => {
      const container = containerRef.current
      const el = letterRefs.current[idx]
      if (!container || !el) return null
      const cRect = container.getBoundingClientRect()
      const lRect = el.getBoundingClientRect()
      return {
        x: lRect.left - cRect.left + lRect.width / 2 - 16,
        y: lRect.top - cRect.top - 34,
      }
    }

    if (prefersReduced) {
      const pPos = getLetterTopCenter(0)
      if (pPos) {
        setSpritePos({ x: pPos.x, y: pPos.y, visible: true })
        setPose("idle")
      }
      return
    }

    let rafId = 0
    let startTime = performance.now()
    let lastBounceStep = -1

    // Segment timings (ms):
    // 0: Teleport-in at P (0..350)
    // 1..5: Run/hop P -> I -> Y -> U -> S -> H (5 * 340 = 1700ms)
    // 6: Big Mario leap H (idx 5) -> E of DHONDGE (idx 12) (700ms)
    // 7: Land & celebrate on E (450ms)
    // 8: Teleport-out at E (350ms)
    const TELEPORT_IN = 350
    const STEP_MS = 340
    const RUN_TOTAL = STEP_MS * 5
    const BIG_LEAP_MS = 720
    const LAND_E_MS = 450
    const TELEPORT_OUT = 350
    const TOTAL_LOOP = TELEPORT_IN + RUN_TOTAL + BIG_LEAP_MS + LAND_E_MS + TELEPORT_OUT

    const triggerBounce = (idx: number, sparkText?: string) => {
      setBouncedIndex(idx)
      setTimeout(() => {
        setBouncedIndex((curr) => (curr === idx ? null : curr))
      }, 150)

      if (sparkText) {
        const pt = getLetterTopCenter(idx)
        if (pt) {
          setTeleportState((s) => ({
            ...s,
            spark: sparkText,
            sparkX: pt.x + 4,
            sparkY: pt.y - 16,
          }))
          setTimeout(() => {
            setTeleportState((s) => ({ ...s, spark: null }))
          }, 380)
        }
      }
    }

    const tick = (now: number) => {
      const elapsed = (now - startTime) % TOTAL_LOOP

      if (elapsed < TELEPORT_IN) {
        // Phase 0: Teleport in at P (index 0)
        const p = getLetterTopCenter(0)
        if (p) {
          const t = elapsed / TELEPORT_IN
          setSpritePos({ x: p.x, y: p.y - (1 - t) * 14, visible: true })
          setFacing(1)
          setPose("idle")
          setTeleportState((s) => ({
            ...s,
            opacity: t < 0.35 ? 0.3 : 1,
            scale: 0.4 + 0.6 * t,
          }))
          if (lastBounceStep !== 0) {
            lastBounceStep = 0
            triggerBounce(0)
          }
        }
      } else if (elapsed < TELEPORT_IN + RUN_TOTAL) {
        // Phase 1: Run & hop P(0) -> I(1) -> Y(2) -> U(3) -> S(4) -> H(5)
        const runElapsed = elapsed - TELEPORT_IN
        const stepIdx = Math.min(4, Math.floor(runElapsed / STEP_MS))
        const localT = (runElapsed % STEP_MS) / STEP_MS

        const from = getLetterTopCenter(stepIdx)
        const to = getLetterTopCenter(stepIdx + 1)

        if (from && to) {
          const x = from.x + (to.x - from.x) * localT
          const hopHeight = 14
          const y =
            from.y +
            (to.y - from.y) * localT -
            Math.sin(localT * Math.PI) * hopHeight

          setSpritePos({ x, y, visible: true })
          setFacing(1)
          setTeleportState((s) => ({ ...s, opacity: 1, scale: 1 }))
          setPose(localT > 0.15 && localT < 0.85 ? "jump" : stepIdx % 2 === 0 ? "run1" : "run2")

          if (localT > 0.82 && lastBounceStep !== stepIdx + 1) {
            lastBounceStep = stepIdx + 1
            triggerBounce(stepIdx + 1)
          }
        }
      } else if (elapsed < TELEPORT_IN + RUN_TOTAL + BIG_LEAP_MS) {
        // Phase 2: Big Mario leap from H (idx 5) -> E of DHONDGE (idx 12)
        const leapT = (elapsed - TELEPORT_IN - RUN_TOTAL) / BIG_LEAP_MS
        const from = getLetterTopCenter(5)
        const to = getLetterTopCenter(12)

        if (from && to) {
          const x = from.x + (to.x - from.x) * leapT
          const baseLineY = from.y + (to.y - from.y) * leapT
          const arcY = Math.sin(leapT * Math.PI) * 52
          setSpritePos({ x, y: baseLineY - arcY, visible: true })
          setFacing(to.x >= from.x ? 1 : -1)
          setPose("jump")
          setTeleportState((s) => ({ ...s, opacity: 1, scale: 1 }))

          if (leapT > 0.9 && lastBounceStep !== 12) {
            lastBounceStep = 12
            triggerBounce(12, "+1")
          }
        }
      } else if (elapsed < TELEPORT_IN + RUN_TOTAL + BIG_LEAP_MS + LAND_E_MS) {
        // Phase 3: Celebrate on E
        const ePos = getLetterTopCenter(12)
        if (ePos) {
          setSpritePos({ x: ePos.x, y: ePos.y, visible: true })
          setFacing(1)
          setPose("idle")
          setTeleportState((s) => ({ ...s, opacity: 1, scale: 1 }))
        }
      } else {
        // Phase 4: Teleport out from E -> back to P
        const outT =
          (elapsed - TELEPORT_IN - RUN_TOTAL - BIG_LEAP_MS - LAND_E_MS) /
          TELEPORT_OUT
        const ePos = getLetterTopCenter(12)
        if (ePos) {
          setSpritePos({ x: ePos.x, y: ePos.y - outT * 18, visible: true })
          setPose("jump")
          setTeleportState((s) => ({
            ...s,
            opacity: outT > 0.65 ? 0 : 1 - outT * 0.7,
            scale: 1 - outT * 0.6,
          }))
          lastBounceStep = -1
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <h1
      ref={containerRef}
      className="relative font-pixel text-3xl sm:text-4xl md:text-5xl text-vibrant-orange leading-[1.35] tracking-tight pt-8 select-none"
    >
      {/* Mini Pixel Hero Sprite */}
      {spritePos.visible && (
        <div
          className="pointer-events-none absolute z-20"
          style={{
            left: `${spritePos.x}px`,
            top: `${spritePos.y}px`,
          }}
        >
          <MiniHeroSprite
            pose={pose}
            facing={facing}
            opacity={teleportState.opacity}
            scale={teleportState.scale}
          />
        </div>
      )}

      {/* Pixel "+1" Spark on E */}
      {teleportState.spark && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute z-20 font-pixel text-xs text-lime-green drop-shadow-[2px_2px_0px_#1e3a0f]"
          style={{
            left: `${teleportState.sparkX}px`,
            top: `${teleportState.sparkY}px`,
          }}
        >
          {teleportState.spark}
        </span>
      )}

      {/* Line 1: PIYUSH (indices 0..5) */}
      <span className="block">
        {LINE_1.map((char, idx) => (
          <span
            key={`l1-${idx}`}
            ref={(el) => {
              letterRefs.current[idx] = el
            }}
            className="inline-block transition-transform duration-150"
            style={{
              transform: bouncedIndex === idx ? "translateY(4px)" : "translateY(0px)",
            }}
          >
            {char}
          </span>
        ))}
      </span>

      {/* Line 2: DHONDGE (indices 6..12) */}
      <span className="block">
        {LINE_2.map((char, idx) => {
          const globalIdx = 6 + idx
          return (
            <span
              key={`l2-${idx}`}
              ref={(el) => {
                letterRefs.current[globalIdx] = el
              }}
              className="inline-block transition-transform duration-150"
              style={{
                transform:
                  bouncedIndex === globalIdx ? "translateY(4px)" : "translateY(0px)",
              }}
            >
              {char}
            </span>
          )
        })}
      </span>
    </h1>
  )
}
