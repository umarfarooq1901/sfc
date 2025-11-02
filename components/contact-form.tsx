"use client"
import { useState } from "react"
import type React from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: ""
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")
    // Simulate send
    await new Promise((r) => setTimeout(r, 1500))
    setStatus("sent")
  }

  const projectTypes = [
    "Website Design",
    "Web Application",
    "Mobile App",
    "Brand Identity",
    "Marketing Site",
    "E-commerce",
    "Other"
  ]

  const budgetRanges = [
    "$5k - $10k",
    "$10k - $25k",
    "$25k - $50k",
    "$50k - $100k",
    "$100k+"
  ]

  const timelineOptions = [
    "1-2 months",
    "3-4 months",
    "5-6 months",
    "6+ months",
    "Flexible"
  ]

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center rounded-xl border border-zinc-800/70 bg-zinc-950 p-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 text-green-500"
        >
          <CheckCircle className="h-10 w-10" />
        </motion.div>
        <h3 className="text-2xl font-semibold text-white mb-2">Message Sent!</h3>
        <p className="text-zinc-400 mb-6">
          Thank you for reaching out. We'll get back to you within 24 hours with a detailed response.
        </p>
        <Button
          onClick={() => {
            setStatus("idle")
            setFormData({
              name: "",
              email: "",
              company: "",
              phone: "",
              projectType: "",
              budget: "",
              timeline: "",
              message: ""
            })
          }}
          className="bg-primary hover:bg-primary/90"
        >
          Send Another Message
        </Button>
      </motion.div>
    )
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="space-y-6 rounded-xl border border-zinc-800/70 bg-zinc-950 p-8"
    >
      {/* Basic Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <label className="mb-2 block text-sm font-medium text-zinc-300">Full Name *</label>
          <Input
            required
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your full name"
            className="bg-zinc-900 border-zinc-700 focus:border-primary transition-colors duration-300"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
        >
          <label className="mb-2 block text-sm font-medium text-zinc-300">Email Address *</label>
          <Input
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="you@company.com"
            className="bg-zinc-900 border-zinc-700 focus:border-primary transition-colors duration-300"
          />
        </motion.div>
      </div>

      {/* Company & Phone */}
      <div className="grid gap-4 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <label className="mb-2 block text-sm font-medium text-zinc-300">Company</label>
          <Input
            name="company"
            value={formData.company}
            onChange={handleInputChange}
            placeholder="Your company name"
            className="bg-zinc-900 border-zinc-700 focus:border-primary transition-colors duration-300"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
        >
          <label className="mb-2 block text-sm font-medium text-zinc-300">Phone Number</label>
          <Input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="+1 (555) 123-4567"
            className="bg-zinc-900 border-zinc-700 focus:border-primary transition-colors duration-300"
          />
        </motion.div>
      </div>

      {/* Project Details */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label className="mb-2 block text-sm font-medium text-zinc-300">Project Type *</label>
          <select
            required
            name="projectType"
            value={formData.projectType}
            onChange={handleInputChange}
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-white focus:border-primary focus:outline-none transition-colors duration-300"
          >
            <option value="">Select type</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <label className="mb-2 block text-sm font-medium text-zinc-300">Budget Range</label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleInputChange}
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-white focus:border-primary focus:outline-none transition-colors duration-300"
          >
            <option value="">Select budget</option>
            {budgetRanges.map((budget) => (
              <option key={budget} value={budget}>{budget}</option>
            ))}
          </select>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label className="mb-2 block text-sm font-medium text-zinc-300">Timeline</label>
          <select
            name="timeline"
            value={formData.timeline}
            onChange={handleInputChange}
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-white focus:border-primary focus:outline-none transition-colors duration-300"
          >
            <option value="">Select timeline</option>
            {timelineOptions.map((timeline) => (
              <option key={timeline} value={timeline}>{timeline}</option>
            ))}
          </select>
        </motion.div>
      </div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <label className="mb-2 block text-sm font-medium text-zinc-300">Project Details *</label>
        <Textarea
          required
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          placeholder="Tell us about your project, goals, and any specific requirements..."
          className="min-h-32 bg-zinc-900 border-zinc-700 focus:border-primary transition-colors duration-300 resize-none"
        />
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          type="submit"
          disabled={status !== "idle"}
          className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {status === "idle" && (
            <>
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </>
          )}
          {status === "sending" && (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          )}
        </Button>
      </motion.div>

      {/* Privacy Notice */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-xs text-zinc-500 text-center"
      >
        We reply within 24 hours. Your data stays private and secure.
      </motion.p>
    </motion.form>
  )
}
