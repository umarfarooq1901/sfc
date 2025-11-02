"use client"

import { motion } from "framer-motion"
import { Tilt } from "@/components/motion/tilt"
import { Linkedin, Twitter, Globe, Mail } from "lucide-react"

const teamMembers = [
  {
    name: "Alex Chen",
    role: "Founder & CEO",
    avatar: "👨‍💼",
    bio: "Visionary leader with 15+ years in digital product design and business strategy.",
    expertise: ["Product Strategy", "Business Development", "Team Leadership"],
    social: {
      linkedin: "#",
      twitter: "#",
      website: "#",
      email: "alex@company.com"
    },
    color: "from-blue-500 to-blue-600"
  },
  {
    name: "Sarah Rodriguez",
    role: "Creative Director",
    avatar: "👩‍🎨",
    bio: "Award-winning designer passionate about creating meaningful user experiences.",
    expertise: ["UX/UI Design", "Brand Identity", "Design Systems"],
    social: {
      linkedin: "#",
      twitter: "#",
      website: "#",
      email: "sarah@company.com"
    },
    color: "from-purple-500 to-purple-600"
  },
  {
    name: "Michael Thompson",
    role: "Lead Developer",
    avatar: "👨‍💻",
    bio: "Full-stack engineer specializing in modern web technologies and performance optimization.",
    expertise: ["Frontend Development", "Backend Systems", "DevOps"],
    social: {
      linkedin: "#",
      twitter: "#",
      website: "#",
      email: "michael@company.com"
    },
    color: "from-green-500 to-green-600"
  },
  {
    name: "Emily Wang",
    role: "Product Manager",
    avatar: "👩‍💼",
    bio: "Strategic thinker focused on user research and product-market fit.",
    expertise: ["Product Strategy", "User Research", "Agile Development"],
    social: {
      linkedin: "#",
      twitter: "#",
      website: "#",
      email: "emily@company.com"
    },
    color: "from-pink-500 to-pink-600"
  },
  {
    name: "David Kim",
    role: "Senior Designer",
    avatar: "👨‍🎨",
    bio: "Visual designer with expertise in motion graphics and interactive experiences.",
    expertise: ["Visual Design", "Motion Graphics", "Prototyping"],
    social: {
      linkedin: "#",
      twitter: "#",
      website: "#",
      email: "david@company.com"
    },
    color: "from-orange-500 to-orange-600"
  },
  {
    name: "Lisa Johnson",
    role: "Marketing Director",
    avatar: "👩‍💼",
    bio: "Growth marketing expert focused on digital strategy and brand development.",
    expertise: ["Digital Marketing", "Brand Strategy", "Growth Hacking"],
    social: {
      linkedin: "#",
      twitter: "#",
      website: "#",
      email: "lisa@company.com"
    },
    color: "from-red-500 to-red-600"
  }
]

export function TeamSection() {
  return (
    <div className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-semibold mb-4">Meet our team</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          We're a diverse group of passionate professionals united by our commitment to excellence and innovation.
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Tilt>
              <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                {/* Avatar and Role */}
                <div className="text-center mb-4">
                  <div className={`mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r ${member.color} text-white text-2xl`}>
                    {member.avatar}
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                </div>
                
                {/* Bio */}
                <p className="text-sm text-zinc-400 mb-4 leading-relaxed text-center">
                  {member.bio}
                </p>
                
                {/* Expertise */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Expertise</h4>
                  <div className="flex flex-wrap gap-1">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block px-2 py-1 text-xs bg-zinc-800/50 text-zinc-300 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Social Links */}
                <div className="flex justify-center gap-3 pt-4 border-t border-zinc-800">
                  <a
                    href={member.social.linkedin}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={member.social.twitter}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                  <a
                    href={member.social.website}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <Globe className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${member.social.email}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
      
      {/* Team Culture */}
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
                Our culture
              </h3>
              <p className="text-zinc-300 max-w-3xl mx-auto mb-8 text-lg leading-relaxed">
                We foster a culture of creativity, collaboration, and continuous learning. 
                Our team members are encouraged to think outside the box and push the boundaries of what's possible.
              </p>
              
              <div className="grid gap-6 md:grid-cols-4">
                {[
                  { value: "Remote First", desc: "Work from anywhere" },
                  { value: "Flexible Hours", desc: "Work when you're most productive" },
                  { value: "Learning Budget", desc: "Continuous skill development" },
                  { value: "Team Events", desc: "Regular virtual & in-person meetups" }
                ].map((item, index) => (
                  <motion.div
                    key={item.value}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-lg font-semibold text-primary mb-1">{item.value}</div>
                    <div className="text-sm text-zinc-400">{item.desc}</div>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-zinc-800">
                <p className="text-zinc-400 mb-4">
                  Interested in joining our team? We're always looking for talented individuals who share our passion for excellence.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                >
                  Join Our Team
                </a>
              </div>
            </div>
          </div>
        </Tilt>
      </motion.div>
    </div>
  )
}
