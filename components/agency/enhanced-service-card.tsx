"use client"

import type React from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"
import { type ReactNode, useCallback } from "react"

type EnhancedServiceCardProps = {
  icon: ReactNode
  title: string
  description: string
  bullets?: string[]
  className?: string
  gradient?: string
  delay?: number
}

export function EnhancedServiceCard({ 
  icon, 
  title, 
  description, 
  bullets = [], 
  className, 
  gradient = "from-primary/20 to-blue-500/20",
  delay = 0 
}: EnhancedServiceCardProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-50, 50], [8, -8])
  const rotateY = useTransform(x, [-50, 50], [-8, 8])
  const rX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const rY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  const onMouse = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
      const relX = e.clientX - rect.left - rect.width / 2
      const relY = e.clientY - rect.top - rect.height / 2
      x.set(Math.max(-50, Math.min(50, (relX / (rect.width / 2)) * 50)))
      y.set(Math.max(-50, Math.min(50, (relY / (rect.height / 2)) * 50)))
    },
    [x, y],
  )

  const reset = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      onMouseMove={onMouse}
      onMouseLeave={reset}
      style={{ rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" }}
      className={cn(
        "group relative rounded-2xl border border-white/10 bg-card/60 p-6 shadow-lg transition-all duration-300",
        "hover:border-primary/50 hover:shadow-[0_20px_60px_-10px_rgba(20,184,166,0.3)] hover:-translate-y-2",
        "focus-within:border-primary/60",
        className,
      )}
      aria-label={title}
    >
      {/* Gradient background */}
      <div className={cn(
        "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
        gradient
      )} />
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Border glow */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 group-hover:ring-primary/20 transition-all duration-300" />
      
      {/* Content */}
      <div className="relative z-10" style={{ transform: "translateZ(24px)" }}>
        {/* Icon with enhanced styling */}
        <div className="mb-4">
          <div
            className={cn(
              "size-14 shrink-0 rounded-xl grid place-items-center transition-all duration-300",
              "bg-gradient-to-br from-primary/20 to-blue-500/20 text-primary",
              "ring-1 ring-inset ring-primary/30 group-hover:ring-primary/50",
              "group-hover:scale-110 group-hover:shadow-lg"
            )}
          >
            <div className="group-hover:scale-110 transition-transform duration-300">
              {icon}
            </div>
          </div>
        </div>
        
        {/* Title and description */}
        <div className="space-y-3 mb-4">
          <h3 className="text-xl font-bold leading-tight text-white group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground/90 leading-relaxed">
            {description}
          </p>
        </div>
        
        {/* Bullets with enhanced styling */}
        {bullets.length > 0 && (
          <ul
            className="grid gap-2 text-sm text-muted-foreground/90"
            style={{ transform: "translateZ(12px)" }}
          >
            {bullets.map((b, i) => (
              <motion.li 
                key={i} 
                className="flex items-start gap-3 group/item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: delay + 0.1 + i * 0.05 }}
              >
                <motion.span 
                  className="mt-1.5 size-2 shrink-0 rounded-full bg-gradient-to-r from-primary to-blue-500"
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                />
                <span className="group-hover/item:text-white/90 transition-colors duration-200">
                  {b}
                </span>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
      
      {/* Hover glow effect */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(20,184,166,0.08), transparent 40%)",
        }}
        onMouseMove={(e) => {
          const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
          const mx = ((e.clientX - r.left) / r.width) * 100
          const my = ((e.clientY - r.top) / r.height) * 100
          ;(e.currentTarget as HTMLDivElement).style.setProperty("--mx", `${mx}%`)
          ;(e.currentTarget as HTMLDivElement).style.setProperty("--my", `${my}%`)
        }}
      />
      
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-2xl">
        <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-primary/30 to-transparent rounded-bl-2xl" />
      </div>
    </motion.div>
  )
}
