"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    company: "TechStart Inc.",
    avatar: "👩‍💼",
    content: "Working with this team was a game-changer for our business. They delivered a stunning website that perfectly captures our brand and drives conversions. The attention to detail and user experience is exceptional.",
    rating: 5,
    project: "E-commerce Website Redesign"
  },
  {
    name: "Michael Chen",
    role: "Founder, DesignLab",
    company: "DesignLab",
    avatar: "👨‍💻",
    content: "The level of creativity and technical expertise is outstanding. They transformed our vision into a reality that exceeded our expectations. Our new brand identity has received countless compliments.",
    rating: 5,
    project: "Brand Identity & Website"
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director, GrowthCo",
    company: "GrowthCo",
    avatar: "👩‍🎨",
    content: "Professional, responsive, and incredibly talented. They delivered our mobile app on time and within budget. The user interface is intuitive and the performance is lightning fast.",
    rating: 5,
    project: "Mobile App Development"
  },
  {
    name: "David Thompson",
    role: "CTO, InnovationCorp",
    company: "InnovationCorp",
    avatar: "👨‍🔬",
    content: "Outstanding technical implementation and attention to performance. Our web application loads in under 2 seconds and handles thousands of concurrent users seamlessly.",
    rating: 5,
    project: "Enterprise Web Application"
  },
  {
    name: "Lisa Wang",
    role: "Product Manager, StartupXYZ",
    company: "StartupXYZ",
    avatar: "👩‍💼",
    content: "They truly understand user experience and business goals. Our conversion rates increased by 40% after the redesign. The team is collaborative and always goes above and beyond.",
    rating: 5,
    project: "SaaS Platform Redesign"
  },
  {
    name: "James Wilson",
    role: "Creative Director, BrandStudio",
    company: "BrandStudio",
    avatar: "👨‍🎨",
    content: "Exceptional design work that perfectly balances aesthetics with functionality. They created a design system that scales beautifully across all our digital touchpoints.",
    rating: 5,
    project: "Design System & Website"
  }
]

export function TestimonialsSection() {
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
          What our clients say
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-zinc-400 max-w-2xl mx-auto text-lg"
        >
          Don't just take our word for it. Here's what our clients have to say about working with us.
        </motion.p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Tilt>
              <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                {/* Quote Icon */}
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                  <Quote className="h-5 w-5" />
                </div>
                
                {/* Rating */}
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Content */}
                <blockquote className="text-zinc-300 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </blockquote>
                
                {/* Project Type */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs bg-primary/20 text-primary rounded-full">
                    {testimonial.project}
                  </span>
                </div>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800 text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-zinc-400">{testimonial.role}</div>
                    <div className="text-xs text-zinc-500">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Trust Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mt-16 text-center"
      >
        <Tilt>
          <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold mb-6">Trusted by industry leaders</h3>
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { value: "98%", label: "Client Satisfaction" },
                { value: "4.9/5", label: "Average Rating" },
                { value: "95%", label: "Project Success Rate" },
                { value: "100%", label: "On-Time Delivery" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-zinc-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-zinc-800">
              <p className="text-zinc-400 mb-4">
                Join hundreds of satisfied clients who have transformed their digital presence with us.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
              >
                Start Your Success Story
              </a>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </section>
  )
}
