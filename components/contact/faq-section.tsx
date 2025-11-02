"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, MessageCircle, Clock, Users, Zap } from "lucide-react"
import { Tilt } from "@/components/motion/tilt"

const faqs = [
  {
    question: "What services do you offer?",
    answer: "We provide comprehensive digital solutions including web design, development, mobile apps, branding, and digital marketing. Our team specializes in creating user-centered experiences that drive business growth.",
    icon: MessageCircle
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope and complexity. A simple website might take 2-4 weeks, while complex applications can take 3-6 months. We'll provide a detailed timeline during our initial consultation.",
    icon: Clock
  },
  {
    question: "What is your team size and expertise?",
    answer: "We're a team of 15+ experienced designers, developers, and strategists. Our expertise spans modern web technologies, design systems, and business strategy. We work with clients of all sizes, from startups to enterprise.",
    icon: Users
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes! We offer various support packages including maintenance, updates, and ongoing development. We believe in building long-term partnerships and ensuring your digital products continue to perform optimally.",
    icon: Zap
  },
  {
    question: "What technologies do you use?",
    answer: "We use modern, proven technologies including React, Next.js, Node.js, and cloud platforms. We choose the best tools for each project, ensuring scalability, performance, and maintainability.",
    icon: Zap
  },
  {
    question: "How do you handle project communication?",
    answer: "We maintain transparent communication through regular check-ins, progress updates, and collaborative tools. You'll have a dedicated project manager and direct access to the team throughout the process.",
    icon: MessageCircle
  }
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold mb-4">Frequently Asked Questions</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Get answers to common questions about our services, process, and what makes us different.
        </p>
      </div>

      <div className="grid gap-4 max-w-4xl mx-auto">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <Tilt>
              <div className="rounded-xl border border-zinc-800/70 bg-zinc-950 overflow-hidden transition-all duration-300 hover:shadow-[0_10px_40px_-12px_rgba(20,184,166,0.28)]">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between group hover:bg-zinc-900/50 transition-colors duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                      <faq.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-medium text-white group-hover:text-primary transition-colors duration-300">
                      {faq.question}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-6 w-6 items-center justify-center text-zinc-400 group-hover:text-primary transition-colors duration-300"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <div className="pt-2 text-zinc-300 leading-relaxed">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Additional Help Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-12 text-center"
      >
        <Tilt>
          <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-4">Still have questions?</h3>
            <p className="text-zinc-400 mb-6">
              Can't find what you're looking for? Our team is here to help with any specific questions about your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:hello@company.com"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
              >
                Send us an email
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-zinc-800 hover:scale-105"
              >
                Schedule a call
              </a>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </div>
  )
}
