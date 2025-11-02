"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { 
  Code, 
  Smartphone, 
  Database, 
  Cloud, 
  Shield, 
  Zap 
} from "lucide-react"

const technologyCategories = [
  {
    icon: Code,
    title: "Frontend Technologies",
    description: "Modern, performant frontend frameworks and tools",
    technologies: [
      { name: "React", type: "Framework", experience: "Expert" },
      { name: "Next.js", type: "Framework", experience: "Expert" },
      { name: "TypeScript", type: "Language", experience: "Expert" },
      { name: "Tailwind CSS", type: "Styling", experience: "Expert" },
      { name: "Framer Motion", type: "Animation", experience: "Advanced" }
    ],
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Smartphone,
    title: "Mobile & Cross-Platform",
    description: "Solutions for mobile and responsive experiences",
    technologies: [
      { name: "React Native", type: "Mobile", experience: "Advanced" },
      { name: "Progressive Web Apps", type: "Web", experience: "Expert" },
      { name: "Responsive Design", type: "Design", experience: "Expert" },
      { name: "Touch Interactions", type: "UX", experience: "Advanced" }
    ],
    color: "from-green-500 to-green-600"
  },
  {
    icon: Database,
    title: "Backend & APIs",
    description: "Robust backend solutions and integrations",
    technologies: [
      { name: "Node.js", type: "Runtime", experience: "Expert" },
      { name: "Python", type: "Language", experience: "Advanced" },
      { name: "PostgreSQL", type: "Database", experience: "Advanced" },
      { name: "GraphQL", type: "API", experience: "Advanced" },
      { name: "REST APIs", type: "API", experience: "Expert" }
    ],
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure and deployment",
    technologies: [
      { name: "AWS", type: "Cloud", experience: "Advanced" },
      { name: "Vercel", type: "Platform", experience: "Expert" },
      { name: "Docker", type: "Containerization", experience: "Advanced" },
      { name: "GitHub Actions", type: "CI/CD", experience: "Advanced" }
    ],
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: Shield,
    title: "Security & Performance",
    description: "Enterprise-grade security and optimization",
    technologies: [
      { name: "SSL/TLS", type: "Security", experience: "Expert" },
      { name: "OAuth 2.0", type: "Authentication", experience: "Advanced" },
      { name: "Core Web Vitals", type: "Performance", experience: "Expert" },
      { name: "CDN Optimization", type: "Performance", experience: "Advanced" }
    ],
    color: "from-red-500 to-red-600"
  },
  {
    icon: Zap,
    title: "Emerging Technologies",
    description: "Cutting-edge solutions for future-ready applications",
    technologies: [
      { name: "AI/ML Integration", type: "Intelligence", experience: "Intermediate" },
      { name: "Web3", type: "Blockchain", experience: "Intermediate" },
      { name: "AR/VR", type: "Immersive", experience: "Learning" },
      { name: "Edge Computing", type: "Infrastructure", experience: "Advanced" }
    ],
    color: "from-indigo-500 to-indigo-600"
  }
]

const experienceLevels = {
  Expert: "text-green-400",
  Advanced: "text-blue-400",
  Intermediate: "text-yellow-400",
  Learning: "text-orange-400"
}

export function TechnologiesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-semibold md:text-4xl lg:text-5xl mb-4">
          Technologies we use
        </h2>
        <p className="text-zinc-400 max-w-3xl mx-auto text-lg">
          We stay current with the latest technologies to deliver cutting-edge solutions 
          that are scalable, secure, and performant.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {technologyCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Tilt>
              <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                {/* Header */}
                <div className="text-center mb-6">
                  <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r ${category.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    <category.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors duration-300">
                    {category.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {category.description}
                  </p>
                </div>
                
                {/* Technologies */}
                <div className="space-y-3">
                  {category.technologies.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 + techIndex * 0.05 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/50 border border-zinc-800/50"
                    >
                      <div>
                        <div className="font-medium text-white text-sm">{tech.name}</div>
                        <div className="text-xs text-zinc-500">{tech.type}</div>
                      </div>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full bg-zinc-800/50 ${experienceLevels[tech.experience as keyof typeof experienceLevels]}`}>
                        {tech.experience}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
      
      {/* Technology Philosophy */}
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
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(20,184,166,0.2),transparent_50%)]" />
            </div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-2xl md:text-3xl font-semibold mb-6">
                Our technology philosophy
              </h3>
              <p className="text-zinc-300 max-w-3xl mx-auto mb-8 text-lg leading-relaxed">
                We choose technologies based on project requirements, not just trends. 
                Our focus is on proven solutions that deliver reliability, performance, and maintainability.
              </p>
              
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: "Right Tool for the Job",
                    description: "We select technologies based on specific project needs and constraints"
                  },
                  {
                    title: "Proven & Reliable",
                    description: "We prefer battle-tested technologies that ensure stability and performance"
                  },
                  {
                    title: "Future-Proof",
                    description: "We build with technologies that will stand the test of time"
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
              
              <div className="mt-8 pt-6 border-t border-zinc-800">
                <p className="text-zinc-400 mb-4">
                  Want to know more about our technology stack or have specific requirements? 
                  Let's discuss how we can leverage the right technologies for your project.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                >
                  Discuss Your Project
                </a>
              </div>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </section>
  )
}
