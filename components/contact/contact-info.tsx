"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Clock, MessageSquare, Globe } from "lucide-react"
import { Tilt } from "@/components/motion/tilt"

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@company.com",
    description: "We'll respond within 24 hours",
    href: "mailto:hello@company.com",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+1 (555) 123-4567",
    description: "Mon-Fri, 9AM-6PM EST",
    href: "tel:+15551234567",
    color: "from-green-500 to-green-600"
  },
  {
    icon: MapPin,
    title: "Office",
    value: "San Francisco, CA",
    description: "Visit us anytime",
    href: "#",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "< 24 hours",
    description: "Quick turnaround guaranteed",
    href: "#",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    value: "Available now",
    description: "Get instant help",
    href: "#",
    color: "from-pink-500 to-pink-600"
  },
  {
    icon: Globe,
    title: "Global",
    value: "24/7 Support",
    description: "We work across timezones",
    href: "#",
    color: "from-cyan-500 to-cyan-600"
  }
]

export function ContactInfo() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">Get in touch</h2>
        <p className="mt-2 text-zinc-400">
          Multiple ways to reach us. Choose what works best for you.
        </p>
      </div>
      
      <div className="grid gap-4">
        {contactMethods.map((method, index) => (
          <motion.div
            key={method.title}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Tilt>
              <a
                href={method.href}
                className="group block rounded-xl border border-zinc-800/70 bg-zinc-950 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-12px_rgba(20,184,166,0.28)]"
              >
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${method.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    <method.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white group-hover:text-primary transition-colors duration-300">
                      {method.title}
                    </h3>
                    <p className="mt-1 text-lg font-medium text-white">
                      {method.value}
                    </p>
                    <p className="mt-1 text-sm text-zinc-400">
                      {method.description}
                    </p>
                  </div>
                </div>
              </a>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 rounded-xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-6"
      >
        <h3 className="text-lg font-semibold mb-4">Business Hours</h3>
        <div className="grid gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-400">Monday - Friday</span>
            <span className="text-white">9:00 AM - 6:00 PM EST</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-400">Saturday</span>
            <span className="text-white">10:00 AM - 4:00 PM EST</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-400">Sunday</span>
            <span className="text-white">Closed</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-zinc-800">
          <p className="text-sm text-zinc-400">
            <span className="text-primary font-medium">Emergency support</span> available 24/7 for critical issues
          </p>
        </div>
      </motion.div>
    </div>
  )
}
