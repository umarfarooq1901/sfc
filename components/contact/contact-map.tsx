"use client"

import { motion } from "framer-motion"
import { MapPin, Users, Globe, Clock } from "lucide-react"
import { Tilt } from "@/components/motion/tilt"

const locations = [
  {
    city: "San Francisco",
    country: "United States",
    timezone: "PST (UTC-8)",
    team: "25+ people",
    description: "Our main headquarters and innovation hub",
    coordinates: "37.7749° N, 122.4194° W",
    specialties: ["Product Design", "Engineering", "Strategy"]
  },
  {
    city: "New York",
    country: "United States",
    timezone: "EST (UTC-5)",
    team: "15+ people",
    description: "East coast operations and client relations",
    coordinates: "40.7128° N, 74.0060° W",
    specialties: ["Business Development", "Marketing", "UX Research"]
  },
  {
    city: "London",
    country: "United Kingdom",
    timezone: "GMT (UTC+0)",
    team: "20+ people",
    description: "European headquarters and design studio",
    coordinates: "51.5074° N, 0.1278° W",
    specialties: ["Brand Design", "Content Strategy", "Localization"]
  },
  {
    city: "Tokyo",
    country: "Japan",
    timezone: "JST (UTC+9)",
    team: "12+ people",
    description: "Asia-Pacific operations and research",
    coordinates: "35.6762° N, 139.6503° E",
    specialties: ["Mobile Apps", "AI/ML", "User Research"]
  }
]

export function ContactMap() {
  return (
    <div className="space-y-8">
      {/* Map Visualization */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <Tilt>
          <div className="relative rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 p-8 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.1),transparent_50%)]" />
              <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_49%,rgba(20,184,166,0.03)_50%,transparent_51%)] bg-[length:20px_20px]" />
            </div>
            
            {/* Map Content */}
            <div className="relative z-10">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold mb-2">Global Presence</h3>
                <p className="text-zinc-400">Serving clients worldwide with local expertise</p>
              </div>
              
              {/* World Map Representation */}
              <div className="relative mx-auto max-w-4xl">
                <div className="relative w-full h-64 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-xl border border-zinc-700/50 overflow-hidden">
                  {/* Simplified World Map */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl opacity-20">🌍</div>
                  </div>
                  
                  {/* Location Markers */}
                  {locations.map((location, index) => (
                    <motion.div
                      key={location.city}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2, duration: 0.6 }}
                      className={`absolute w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg cursor-pointer transition-all duration-300 hover:scale-150 hover:bg-primary/80`}
                      style={{
                        left: `${20 + (index * 20)}%`,
                        top: `${30 + (index % 2 * 20)}%`
                      }}
                    >
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-zinc-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity duration-300">
                        {location.city}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Tilt>
      </motion.div>

      {/* Location Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {locations.map((location, index) => (
          <motion.div
            key={location.city}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <Tilt>
              <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-12px_rgba(20,184,166,0.28)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-primary transition-colors duration-300">
                      {location.city}
                    </h4>
                    <p className="text-sm text-zinc-400">{location.country}</p>
                  </div>
                </div>
                
                <p className="text-sm text-zinc-300 mb-4">{location.description}</p>
                
                <div className="space-y-2 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    <span>{location.timezone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-3 w-3" />
                    <span>{location.team}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-3 w-3" />
                    <span className="text-xs">{location.coordinates}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-zinc-800">
                  <div className="flex flex-wrap gap-1">
                    {location.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="inline-block px-2 py-1 text-xs bg-zinc-800/50 text-zinc-300 rounded"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
