"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { ArrowRight, Sparkles, Rocket, Zap } from "lucide-react"

export function CTASection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Tilt>
          <div className="relative rounded-3xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 p-8 md:p-16 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(20,184,166,0.2),transparent_50%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(50,205,50,0.1),transparent_50%)]" />
              <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_49%,rgba(20,184,166,0.05)_50%,transparent_51%)] bg-[length:40px_40px]" />
            </div>
            
            {/* Floating Icons */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute top-8 right-8 text-primary/30"
            >
              <Sparkles className="h-8 w-8" />
            </motion.div>
            
            <motion.div
              animate={{ 
                y: [0, 10, 0],
                rotate: [0, -5, 0]
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute bottom-8 left-8 text-secondary/30"
            >
              <Rocket className="h-8 w-8" />
            </motion.div>
            
            <motion.div
              animate={{ 
                y: [0, -8, 0],
                rotate: [0, 3, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 2
              }}
              className="absolute top-1/2 left-12 text-primary/20"
            >
              <Zap className="h-6 w-6" />
            </motion.div>
            
            {/* Content */}
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6"
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Ready to Transform
                  <span className="block text-primary">Your Digital Presence?</span>
                </h2>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl text-zinc-300 max-w-3xl mx-auto mb-8 leading-relaxed"
              >
                Let's create something extraordinary together. Our team of experts is ready to bring your vision to life with cutting-edge design and technology.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
              >
                <a
                  href="/contact"
                  className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary/80 px-8 py-4 text-white font-semibold text-lg transition-all duration-300 hover:from-primary/90 hover:to-primary/70 hover:scale-105 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.5)]"
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                
                <a
                  href="/services"
                  className="group inline-flex items-center justify-center rounded-xl border-2 border-zinc-700 bg-transparent px-8 py-4 text-white font-semibold text-lg transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:scale-105"
                >
                  Explore Services
                </a>
              </motion.div>
              
              {/* Benefits Grid */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto"
              >
                {[
                  {
                    title: "Free Consultation",
                    description: "Get expert advice on your project requirements"
                  },
                  {
                    title: "No Hidden Costs",
                    description: "Transparent pricing with clear deliverables"
                  },
                  {
                    title: "24/7 Support",
                    description: "We're here when you need us, anytime"
                  }
                ].map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary mx-auto">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                    </div>
                    <h3 className="font-semibold text-white mb-2">{benefit.title}</h3>
                    <p className="text-sm text-zinc-400">{benefit.description}</p>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="mt-12 pt-8 border-t border-zinc-800"
              >
                <p className="text-zinc-400 mb-4">
                  Trusted by 500+ companies worldwide
                </p>
                <div className="flex justify-center items-center gap-8 opacity-60">
                  {["🏢", "🚀", "💼", "🌟", "🎯"].map((emoji, index) => (
                    <motion.span
                      key={index}
                      animate={{ 
                        y: [0, -5, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: index * 0.2
                      }}
                      className="text-2xl"
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </section>
  )
}
