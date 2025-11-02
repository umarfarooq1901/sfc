"use client";

import { motion } from "framer-motion";
import { Users, Award, Zap, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Happy Clients",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Award,
    value: "50+",
    label: "Awards Won",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    icon: Zap,
    value: "99.9%",
    label: "Uptime",
    color: "from-green-500 to-green-600",
  },
  {
    icon: TrendingUp,
    value: "300%",
    label: "Growth",
    color: "from-purple-500 to-purple-600",
  },
];

export function StatsSection() {
  return (
    <div className="flex items-center gap-6 px-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="min-w-[220px]"
        >
          <div className="h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 text-center hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-[0_12px_40px_-12px_rgba(20,184,166,0.4)]">
            <div
              className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r ${stat.color} text-white shadow-lg`}
            >
              <stat.icon className="h-6 w-6" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">
              {stat.value}
            </div>
            <p className="text-sm text-zinc-400">{stat.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
