"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useMobile } from "@/hooks/use-mobile"

export function AnimatedCursor() {
  const isMobile = useMobile()
  const [visible, setVisible] = useState(true)
  const [variant, setVariant] = useState<"default" | "hover" | "down">("default")

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  const prefersReduced =
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  const isCoarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches
  const disabled = isMobile || isCoarse

  const springX = useSpring(x, { stiffness: 300, damping: 25, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 300, damping: 25, mass: 0.4 })

  useEffect(() => {
    if (disabled) return

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const leave = () => setVisible(false)
    const enter = () => setVisible(true)

    const down = () => setVariant("down")
    const up = () => setVariant("default")

    window.addEventListener("mousemove", move)
    window.addEventListener("mouseleave", leave)
    window.addEventListener("mouseenter", enter)
    window.addEventListener("mousedown", down)
    window.addEventListener("mouseup", up)

    const selectors = "a, button, [role='button'], [data-cursor]"
    const onHover = () => setVariant("hover")
    const onOut = () => setVariant("default")

    const bindHoverListeners = () => {
      document.querySelectorAll(selectors).forEach((el) => {
        el.addEventListener("mouseenter", onHover)
        el.addEventListener("mouseleave", onOut)
      })
    }
    const unbindHoverListeners = () => {
      document.querySelectorAll(selectors).forEach((el) => {
        el.removeEventListener("mouseenter", onHover)
        el.removeEventListener("mouseleave", onOut)
      })
    }
    bindHoverListeners()

    const observer = new MutationObserver(() => {
      unbindHoverListeners()
      bindHoverListeners()
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseleave", leave)
      window.removeEventListener("mouseenter", enter)
      window.removeEventListener("mousedown", down)
      window.removeEventListener("mouseup", up)
      observer.disconnect()
      unbindHoverListeners()
    }
  }, [disabled, x, y])

  const size = variant === "hover" ? 60 : variant === "down" ? 35 : 40
  const scale = variant === "hover" ? 1.3 : variant === "down" ? 0.8 : 1
  const opacity = visible && !disabled ? 0.7 : 0

  const transition = prefersReduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 200, damping: 20 }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70]"
      style={{ translateX: springX, translateY: springY }}
    >
      <motion.div
        className="rounded-full bg-gradient-to-br from-gray-300 via-gray-100 to-gray-400"
        animate={{ width: size, height: size, scale, opacity }}
        transition={transition}
        style={{
          transform: "translate(-50%, -50%)",
          mixBlendMode: "difference",
          boxShadow: "0 0 8px rgba(255,255,255,0.3), 0 0 20px rgba(200,200,200,0.2)",
        }}
      />
    </motion.div>
  )
}
