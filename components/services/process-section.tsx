"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { 
  Search, 
  Palette, 
  Code, 
  Rocket, 
  BarChart3, 
  Users 
} from "lucide-react"

const processSteps = [
  {
    icon: Search,
    title: "Discovery & Research",
    description: "We dive deep into understanding your business, goals, and target audience.",
    activities: ["Business analysis", "User research", "Competitor analysis", "Requirements gathering"],
    color: "from-blue-500 to-blue-600",
    duration: "1-2 weeks"
  },
  {
    icon: Palette,
    title: "Strategy & Design",
    description: "Creating a comprehensive strategy and designing the user experience.",
    activities: ["Information architecture", "Wireframing", "Visual design", "Prototyping"],
    color: "from-purple-500 to-purple-600",
    duration: "2-4 weeks"
  },
  {
    icon: Code,
    title: "Development & Testing",
    description: "Building your solution with clean, maintainable code and thorough testing.",
    activities: ["Frontend development", "Backend development", "Integration", "Quality assurance"],
    color: "from-green-500 to-green-600",
    duration: "4-8 weeks"
  },
  {
    icon: Rocket,
    title: "Launch & Deployment",
    description: "Carefully deploying your solution and ensuring everything works perfectly.",
    activities: ["Environment setup", "Deployment", "Performance testing", "Go-live support"],
    color: "from-orange-500 to-orange-600",
    duration: "1 week"
  },
  {
    icon: BarChart3,
    title: "Analytics & Optimization",
    description: "Monitoring performance and continuously improving based on data insights.",
    activities: ["Analytics setup", "Performance monitoring", "A/B testing", "Optimization"],
    color: "from-red-500 to-red-600",
    duration: "Ongoing"
  },
  {
    icon: Users,
    title: "Support & Maintenance",
    description: "Providing ongoing support and keeping your solution up-to-date.",
    activities: ["Technical support", "Updates & maintenance", "Performance monitoring", "Security updates"],
    color: "from-indigo-500 to-indigo-600",
    duration: "Ongoing"
  }
]

export function ProcessSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-semibold md:text-4xl lg:text-5xl mb-4">
          Our proven process
        </h2>
        <p className="text-zinc-400 max-w-3xl mx-auto text-lg">
          We follow a systematic approach that ensures quality, transparency, and successful project delivery.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Tilt>
              <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                {/* Header */}
                <div className="text-center mb-6">
                  <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r ${step.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    <step.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                
                {/* Activities */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Activities</h4>
                  <ul className="space-y-2">
                    {step.activities.map((activity, activityIndex) => (
                      <motion.li
                        key={activity}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 + activityIndex * 0.05 }}
                        className="flex items-center gap-2 text-sm text-zinc-400"
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                        {activity}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                {/* Duration */}
                <div className="pt-4 border-t border-zinc-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">Duration</span>
                    <span className="text-sm font-medium text-primary">{step.duration}</span>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
      
      {/* Process Overview */}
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
                Why this process works
              </h3>
              <p className="text-zinc-300 max-w-3xl mx-auto mb-8 text-lg leading-relaxed">
                Our process is designed to minimize risk, maximize transparency, and ensure successful project delivery. 
                Each phase builds upon the previous one, creating a solid foundation for your digital success.
              </p>
              
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: "Transparency",
                    description: "Clear communication and regular updates throughout the process"
                  },
                  {
                    title: "Quality Assurance",
                    description: "Multiple checkpoints and testing phases ensure excellence"
                  },
                  {
                    title: "Flexibility",
                    description: "Adaptable approach that responds to your changing needs"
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
    </section>
  )
}
