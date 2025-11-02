"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { 
  Palette, 
  Code, 
  Smartphone, 
  Zap, 
  Shield, 
  Globe, 
  BarChart3, 
  Users 
} from "lucide-react"

const features = [
  {
    icon: Palette,
    title: "Modern Design",
    description: "Beautiful, intuitive interfaces that users love to interact with",
    color: "from-pink-500 to-rose-600",
    benefits: ["User-centered design", "Responsive layouts", "Design systems"]
  },
  {
    icon: Code,
    title: "Clean Code",
    description: "Maintainable, scalable code that grows with your business",
    color: "from-blue-500 to-cyan-600",
    benefits: ["Modern frameworks", "Best practices", "Performance optimized"]
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Optimized for all devices with seamless cross-platform experience",
    color: "from-green-500 to-emerald-600",
    benefits: ["Responsive design", "Touch-friendly", "Fast loading"]
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance that keeps users engaged and converts",
    color: "from-yellow-500 to-orange-600",
    benefits: ["Core Web Vitals", "CDN optimization", "Lazy loading"]
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security and 99.9% uptime guarantee",
    color: "from-purple-500 to-violet-600",
    benefits: ["SSL encryption", "Regular backups", "24/7 monitoring"]
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Built to scale and reach audiences worldwide",
    color: "from-indigo-500 to-blue-600",
    benefits: ["Multi-language", "Localization", "Global CDN"]
  },
  {
    icon: BarChart3,
    title: "Analytics Ready",
    description: "Built-in analytics and insights to track performance",
    color: "from-teal-500 to-green-600",
    benefits: ["Conversion tracking", "User behavior", "A/B testing"]
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Tools and processes that make teamwork seamless",
    color: "from-red-500 to-pink-600",
    benefits: ["Version control", "Real-time updates", "Project management"]
  }
]

export function FeaturesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold md:text-4xl lg:text-5xl mb-4"
        >
          Why our solutions stand out
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-zinc-400 max-w-3xl mx-auto text-lg"
        >
          We combine cutting-edge technology with proven design principles to deliver exceptional digital experiences.
        </motion.p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Tilt>
              <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${feature.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
                  {feature.description}
                </p>
                
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <motion.li
                      key={benefit}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 + benefitIndex * 0.05 }}
                      className="flex items-center gap-2 text-xs text-zinc-400"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      {benefit}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Feature Highlight */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-16"
      >
        <Tilt>
          <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 p-8 md:p-12 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.3),transparent_50%)]" />
              <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_49%,rgba(20,184,166,0.1)_50%,transparent_51%)] bg-[length:30px_30px]" />
            </div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                Ready to experience the difference?
              </h3>
              <p className="text-zinc-400 max-w-2xl mx-auto mb-8 text-lg">
                Let's discuss how our features can transform your digital presence and drive real business results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                >
                  Start Your Project
                </a>
                <a
                  href="/services"
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-zinc-800 hover:scale-105"
                >
                  View Services
                </a>
              </div>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </section>
  )
}
