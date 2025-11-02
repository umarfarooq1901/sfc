"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { ExternalLink, ArrowRight, TrendingUp, Users, Zap } from "lucide-react"

const caseStudies = [
  {
    title: "E-commerce Platform Redesign",
    client: "Fashion Retailer",
    description: "Complete redesign of an e-commerce platform resulting in 40% increase in conversion rates and 60% improvement in page load speed.",
    challenges: ["Poor mobile experience", "Slow loading times", "Low conversion rates"],
    solutions: ["Responsive design", "Performance optimization", "UX improvements"],
    results: [
      { metric: "40%", label: "Conversion increase" },
      { metric: "60%", label: "Faster loading" },
      { metric: "25%", label: "Mobile revenue boost" }
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Stripe"],
    image: "🛍️",
    color: "from-pink-500 to-rose-600"
  },
  {
    title: "SaaS Dashboard Application",
    client: "B2B Software Company",
    description: "Built a comprehensive dashboard application that helps businesses manage their operations with real-time analytics and reporting.",
    challenges: ["Complex data visualization", "Real-time updates", "Multi-user permissions"],
    solutions: ["Interactive charts", "WebSocket integration", "Role-based access"],
    results: [
      { metric: "300%", label: "User engagement" },
      { metric: "50%", label: "Time savings" },
      { metric: "95%", label: "User satisfaction" }
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Chart.js"],
    image: "📊",
    color: "from-blue-500 to-indigo-600"
  },
  {
    title: "Mobile App Development",
    client: "Health & Fitness Startup",
    description: "Developed a mobile app that tracks fitness activities and provides personalized workout recommendations.",
    challenges: ["Cross-platform compatibility", "Offline functionality", "Data synchronization"],
    solutions: ["React Native", "Local storage", "Cloud sync"],
    results: [
      { metric: "100k+", label: "Downloads" },
      { metric: "4.8/5", label: "App Store rating" },
      { metric: "80%", label: "Daily active users" }
    ],
    technologies: ["React Native", "Firebase", "Redux", "Native APIs"],
    image: "🏃‍♂️",
    color: "from-green-500 to-emerald-600"
  },
  {
    title: "Brand Identity & Website",
    client: "Tech Startup",
    description: "Created a complete brand identity and website that positioned the company as an industry leader.",
    challenges: ["Undefined brand", "Poor online presence", "No design system"],
    solutions: ["Brand strategy", "Modern website", "Design system"],
    results: [
      { metric: "200%", label: "Brand recognition" },
      { metric: "150%", label: "Website traffic" },
      { metric: "90%", label: "Lead quality" }
    ],
    technologies: ["Figma", "Next.js", "Framer Motion", "Tailwind CSS"],
    image: "🎨",
    color: "from-purple-500 to-violet-600"
  }
]

export function CaseStudiesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-semibold md:text-4xl lg:text-5xl mb-4">
          Success stories
        </h2>
        <p className="text-zinc-400 max-w-3xl mx-auto text-lg">
          See how we've helped our clients achieve their goals and transform their businesses 
          through innovative digital solutions.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2">
        {caseStudies.map((study, index) => (
          <motion.div
            key={study.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Tilt>
              <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-r ${study.color} text-white text-2xl`}>
                    {study.image}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-primary transition-colors duration-300">
                      {study.title}
                    </h3>
                    <p className="text-sm text-primary font-medium">{study.client}</p>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                  {study.description}
                </p>
                
                {/* Challenges & Solutions */}
                <div className="grid gap-4 md:grid-cols-2 mb-6">
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Challenges</h4>
                    <ul className="space-y-1">
                      {study.challenges.map((challenge) => (
                        <li key={challenge} className="flex items-center gap-2 text-xs text-zinc-400">
                          <div className="h-1 w-1 rounded-full bg-red-500"></div>
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Solutions</h4>
                    <ul className="space-y-1">
                      {study.solutions.map((solution) => (
                        <li key={solution} className="flex items-center gap-2 text-xs text-zinc-400">
                          <div className="h-1 w-1 rounded-full bg-green-500"></div>
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Results */}
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Results</h4>
                  <div className="grid gap-3 md:grid-cols-3">
                    {study.results.map((result, resultIndex) => (
                      <motion.div
                        key={result.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 + resultIndex * 0.05 }}
                        className="text-center p-3 rounded-lg bg-zinc-900/50 border border-zinc-800/50"
                      >
                        <div className="text-lg font-bold text-primary">{result.metric}</div>
                        <div className="text-xs text-zinc-400">{result.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {study.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-block px-2 py-1 text-xs bg-zinc-800/50 text-zinc-300 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* CTA */}
                <div className="pt-4 border-t border-zinc-800">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors duration-300 group-hover:gap-3"
                  >
                    Discuss similar project
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
      
      {/* Case Study CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-16 text-center"
      >
        <Tilt>
          <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 md:p-12 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.2),transparent_50%)]" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-semibold mb-6">
                Ready to create your success story?
              </h3>
              <p className="text-zinc-300 max-w-2xl mx-auto mb-8 text-lg leading-relaxed">
                Let's discuss your project and see how we can help you achieve similar results. 
                Every project is unique, and we're here to make yours exceptional.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                >
                  Start Your Project
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-zinc-800 hover:scale-105"
                >
                  View More Case Studies
                </a>
              </div>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </section>
  )
}
