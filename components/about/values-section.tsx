"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { Heart, Target, Zap, Users, Shield, Star } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "We're genuinely passionate about creating exceptional digital experiences that make a difference.",
    color: "from-red-500 to-pink-600",
    examples: ["Going above and beyond", "Attention to detail", "Pride in our work"]
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in everything we do, from code quality to user experience.",
    color: "from-blue-500 to-indigo-600",
    examples: ["Best practices", "Performance optimization", "Quality assurance"]
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We embrace new technologies and creative solutions to solve complex problems.",
    color: "from-yellow-500 to-orange-600",
    examples: ["Emerging tech", "Creative thinking", "Continuous learning"]
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe the best results come from working together with our clients and team.",
    color: "from-green-500 to-emerald-600",
    examples: ["Teamwork", "Client partnership", "Open communication"]
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "We operate with honesty, transparency, and ethical practices in all our relationships.",
    color: "from-purple-500 to-violet-600",
    examples: ["Transparent pricing", "Honest feedback", "Ethical decisions"]
  },
  {
    icon: Star,
    title: "Impact",
    description: "We measure success by the positive impact our work has on our clients' businesses.",
    color: "from-amber-500 to-yellow-600",
    examples: ["Business growth", "User satisfaction", "Measurable results"]
  }
]

export function ValuesSection() {
  return (
    <div className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-semibold mb-4">Our core values</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          These principles guide everything we do, from how we work with clients to how we build our products.
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {values.map((value, index) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Tilt>
              <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${value.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  <value.icon className="h-6 w-6" />
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {value.title}
                </h3>
                
                <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
                  {value.description}
                </p>
                
                <ul className="space-y-2">
                  {value.examples.map((example, exampleIndex) => (
                    <motion.li
                      key={example}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 + exampleIndex * 0.05 }}
                      className="flex items-center gap-2 text-xs text-zinc-400"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      {example}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
      
      {/* Values in Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mt-16"
      >
        <Tilt>
          <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 md:p-12 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(20,184,166,0.2),transparent_50%)]" />
            </div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-2xl md:text-3xl font-semibold mb-6">
                Values in action
              </h3>
              <p className="text-zinc-300 max-w-3xl mx-auto mb-8 text-lg leading-relaxed">
                Our values aren't just words on a page—they're the foundation of how we work, 
                how we treat our clients, and how we build our products.
              </p>
              
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: "Client Success",
                    description: "We measure our success by yours. Every decision we make is guided by what's best for your business."
                  },
                  {
                    title: "Continuous Improvement",
                    description: "We're always learning, always growing, always looking for ways to do better."
                  },
                  {
                    title: "Community Impact",
                    description: "We believe in giving back and supporting the communities that support us."
                  }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    className="text-center"
                  >
                    <h4 className="font-semibold text-white mb-3">{item.title}</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </div>
  )
}
