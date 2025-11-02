"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { Calendar, Users, Award, Rocket, Globe, Zap } from "lucide-react"

const timelineEvents = [
  {
    year: "2009",
    title: "Company Founded",
    description: "Started as a small design studio with a vision to create exceptional digital experiences.",
    icon: Calendar,
    color: "from-blue-500 to-blue-600"
  },
  {
    year: "2012",
    title: "First Major Client",
    description: "Landed our first enterprise client, marking the beginning of our growth phase.",
    icon: Users,
    color: "from-green-500 to-green-600"
  },
  {
    year: "2015",
    title: "Team Expansion",
    description: "Grew to 10 team members and opened our first international office.",
    icon: Users,
    color: "from-purple-500 to-purple-600"
  },
  {
    year: "2018",
    title: "Industry Recognition",
    description: "Won our first major design award and were featured in top industry publications.",
    icon: Award,
    color: "from-yellow-500 to-yellow-600"
  },
  {
    year: "2020",
    title: "Global Remote Team",
    description: "Successfully transitioned to a fully remote team spanning 12 countries.",
    icon: Globe,
    color: "from-indigo-500 to-indigo-600"
  },
  {
    year: "2023",
    title: "Innovation Hub",
    description: "Launched our innovation lab focused on AI, AR/VR, and emerging technologies.",
    icon: Rocket,
    color: "from-red-500 to-red-600"
  },
  {
    year: "2024",
    title: "Future Forward",
    description: "Continuing to push boundaries with cutting-edge solutions and sustainable practices.",
    icon: Zap,
    color: "from-orange-500 to-orange-600"
  }
]

export function TimelineSection() {
  return (
    <div className="mb-16">
      <h2 className="text-2xl font-semibold mb-8 text-center">Our journey through time</h2>
      
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-primary opacity-30"></div>
        
        <div className="space-y-8">
          {timelineEvents.map((event, index) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex items-center ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-zinc-950 z-10"></div>
              
              {/* Content Card */}
              <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                <Tilt>
                  <div className="group rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-12px_rgba(20,184,166,0.28)]">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r ${event.color} text-white`}>
                        <event.icon className="h-5 w-5" />
                      </div>
                      <div className="text-sm font-semibold text-primary">{event.year}</div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-white mb-2">{event.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{event.description}</p>
                  </div>
                </Tilt>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Future Vision */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-16 text-center"
      >
        <Tilt>
          <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Looking to the future</h3>
            <p className="text-zinc-300 mb-6 leading-relaxed">
              We're excited about what's next. Our team is constantly exploring new technologies and methodologies 
              to stay at the forefront of digital innovation.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { value: "AI/ML", desc: "Intelligent automation" },
                { value: "AR/VR", desc: "Immersive experiences" },
                { value: "Sustainability", desc: "Green tech focus" }
              ].map((item, index) => (
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-lg font-semibold text-primary mb-1">{item.value}</div>
                  <div className="text-sm text-zinc-400">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </Tilt>
      </motion.div>
    </div>
  )
}
