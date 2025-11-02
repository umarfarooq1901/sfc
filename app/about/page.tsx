import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SectionReveal } from "@/components/motion/section-reveal"
import { Tilt } from "@/components/motion/tilt"
import { TeamSection } from "@/components/about/team-section"
import { ValuesSection } from "@/components/about/values-section"
import { TimelineSection } from "@/components/about/timeline-section"

export default function AboutPage() {
  return (
    <>
      {/* <SiteHeader /> */}
      <main className="mx-auto max-w-6xl px-4 py-14">
        {/* Hero Section */}
        <SectionReveal>
          <div className="text-center mb-16">
            <h1 className="text-pretty text-4xl font-semibold md:text-5xl lg:text-6xl mb-6">
              Our approach to
              <span className="block text-primary">digital excellence</span>
            </h1>
            <p className="text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed">
              We're a small, senior team focused on outcomes. We ship quickly, validate assumptions, and keep quality high
              with thoughtful motion and accessible design.
            </p>
          </div>
        </SectionReveal>

        {/* Process Overview */}
        <SectionReveal delay={0.05}>
          <div className="mb-16">
            <h2 className="text-2xl font-semibold mb-8 text-center">Our proven process</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                { 
                  title: "Discovery", 
                  description: "We align on goals, audience, constraints, and success metrics.",
                  icon: "🔍",
                    color: "from-blue-500 to-blue-600"
                },
                { 
                  title: "Design", 
                  description: "Wireframes → prototypes → polished UI with systemized components.",
                  icon: "🎨",
                    color: "from-purple-500 to-purple-600"
                },
                { 
                  title: "Build", 
                  description: "Modern stacks, performance first, clean and testable code.",
                  icon: "⚡",
                    color: "from-green-500 to-green-600"
                },
                { 
                  title: "Launch & Grow", 
                  description: "Measure, iterate, and expand your product with confidence.",
                  icon: "🚀",
                    color: "from-orange-500 to-orange-600"
                },
              ].map((item, index) => (
                <Tilt key={item.title}>
                  <div className="group h-full rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                    <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-r ${item.color} text-white text-2xl mx-auto transition-transform duration-300 group-hover:scale-110`}>
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3 text-center">{item.title}</h3>
                    <p className="text-zinc-400 text-sm text-center leading-relaxed">{item.description}</p>
                  </div>
                </Tilt>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Who We Are */}
        <SectionReveal delay={0.1}>
          <div className="mb-16">
            <Tilt>
              <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 md:p-12 overflow-hidden relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.2),transparent_50%)]" />
                </div>
                
                <div className="relative z-10">
                  <h2 className="text-2xl md:text-3xl font-semibold mb-6">Who we are</h2>
                  <p className="text-zinc-300 text-lg leading-relaxed mb-6">
                    We're designers and engineers who care about craft. We love shipping elegant, fast experiences that feel
                    alive, with interactions that guide users without getting in the way.
                  </p>
                  <p className="text-zinc-300 leading-relaxed">
                    Our team brings together decades of experience in user experience design, front-end development, and business strategy. 
                    We believe that great digital products are built through collaboration, iteration, and a deep understanding of user needs.
                  </p>
                </div>
              </div>
            </Tilt>
          </div>
        </SectionReveal>

        {/* Stats Section */}
        <SectionReveal delay={0.15}>
          <div className="mb-16">
            <h2 className="text-2xl font-semibold mb-8 text-center">Our impact in numbers</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { k: "50+ Projects", v: "Shipped to production", icon: "📊" },
                { k: "95 Lighthouse", v: "Typical performance score", icon: "⚡" },
                { k: "100% Remote", v: "Global collaboration", icon: "🌍" },
              ].map((m, index) => (
                <Tilt key={m.k}>
                  <div className="group rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                    <div className="text-3xl mb-3">{m.icon}</div>
                    <div className="text-xl font-semibold text-primary mb-2">{m.k}</div>
                    <div className="text-sm text-zinc-400">{m.v}</div>
                  </div>
                </Tilt>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Timeline Section */}
        <SectionReveal delay={0.2}>
          <TimelineSection />
        </SectionReveal>

        {/* Values Section */}
        <SectionReveal delay={0.25}>
          <ValuesSection />
        </SectionReveal>

        {/* Team Section */}
        <SectionReveal delay={0.3}>
          <TeamSection />
        </SectionReveal>

        {/* Tooling & Stack */}
        <SectionReveal delay={0.35}>
          <div className="mb-16">
            <Tilt>
              <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 md:p-12 overflow-hidden relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(50,205,50,0.1),transparent_50%)]" />
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold mb-6">Tooling & Stack</h3>
                  <p className="text-zinc-300 mb-6 leading-relaxed">
                    We use modern, proven technologies that ensure your projects are built to last and scale with your business.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[
                      { category: "Frontend", tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
                      { category: "Backend", tools: ["Node.js", "Python", "PostgreSQL", "Redis"] },
                      { category: "Design", tools: ["Figma", "Framer Motion", "Three.js", "GSAP"] },
                      { category: "DevOps", tools: ["Vercel", "Docker", "GitHub Actions", "AWS"] },
                      { category: "Analytics", tools: ["Google Analytics", "Hotjar", "Mixpanel", "Segment"] },
                      { category: "Testing", tools: ["Jest", "Cypress", "Playwright", "Storybook"] }
                    ].map((section, index) => (
                      <div key={section.category} className="space-y-3">
                        <h4 className="font-semibold text-primary">{section.category}</h4>
                        <div className="flex flex-wrap gap-2">
                          {section.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-md border border-zinc-700 bg-zinc-800/50 px-3 py-1 text-sm text-zinc-300"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          </div>
        </SectionReveal>

        {/* CTA Section */}
        <SectionReveal delay={0.4}>
          <div className="text-center">
            <Tilt>
              <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 md:p-12">
                <h3 className="text-2xl md:text-3xl font-semibold mb-4">Ready to work with us?</h3>
                <p className="text-zinc-300 mb-8 max-w-2xl mx-auto">
                  Let's discuss your project and see how we can help bring your vision to life with our expertise and passion for excellence.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                  >
                    Get Started
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-zinc-800 hover:scale-105"
                  >
                    View Services
                  </a>
                </div>
              </div>
            </Tilt>
          </div>
        </SectionReveal>
      </main>
      <SiteFooter />
    </>
  )
}
