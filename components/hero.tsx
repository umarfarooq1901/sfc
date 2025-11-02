"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"
import Stack from "./Stack"

const images = [
  { id: 1, img: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=500&auto=format" },
  { id: 2, img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=500&auto=format" },
  { id: 3, img: "https://images.unsplash.com/photo-1452626212852-811d58933cae?q=80&w=500&auto=format" },
  { id: 4, img: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=500&auto=format" }
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-pretty text-4xl font-semibold tracking-tight md:text-5xl"
            >
              Build bold digital experiences that convert.
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-zinc-300"
            >
              Apps, websites, web apps, UI/UX, graphic design, and WordPress—crafted with performance, accessibility,
              and motion.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 flex items-center gap-3"
            >
              <Button asChild className="bg-blue-500 hover:bg-blue-600">
                <Link href="/contact">Start a Project</Link>
              </Button>
              <Button asChild variant="secondary" className="border-zinc-800 bg-zinc-900 hover:bg-zinc-800">
                <Link href="/services">Explore Services</Link>
              </Button>
            </motion.div>
            <div className="mt-8 grid grid-cols-3 gap-4 text-sm text-zinc-400">
              <div>Performance-first</div>
              <div>Motion design</div>
              <div>WCAG AA contrast</div>
            </div>
          </div>
          
          <motion.div
            className="relative aspect-[4/3] rounded-xl border border-zinc-800/70 bg-zinc-950 overflow-hidden"
            initial={{ rotateX: 8, rotateY: -8, opacity: 0 }}
            animate={{ rotateX: 0, rotateY: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.1 }}
          >
            <div className="absolute inset-0 rounded-xl bg-[radial-gradient(60%_80%_at_50%_0%,rgba(59,130,246,0.25),transparent)]" />
            
            {/* Stack container with proper sizing and centering */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div 
                className="relative"
                style={{
                  width: '220px',
                  height: '220px',
                }}
              >
                <Stack
                  randomRotation={true}
                  sensitivity={150}
                  sendToBackOnClick={false}
                  cardDimensions={{ width: 190, height: 190 }}
                  cardsData={images}
                />
              </div>
            </div>
            
            {/* Interactive hint positioned at bottom */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 text-center"
            >
              <p className="text-xs font-medium text-blue-400/80 uppercase tracking-wider">
                Drag to interact
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}