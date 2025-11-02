import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ServiceCards } from "@/components/service-cards"
import { SectionReveal } from "@/components/motion/section-reveal"
import { Tilt } from "@/components/motion/tilt"
import { ProcessSection } from "@/components/services/process-section"
import { TechnologiesSection } from "@/components/services/technologies-section"
import { CaseStudiesSection } from "@/components/services/case-studies-section"

export default function ServicesPage() {
  return (
    <>
      {/* <SiteHeader /> */}
      <main>
        {/* Hero Section */}
        <SectionReveal>
          <section className="mx-auto max-w-6xl px-4 py-14">
            <div className="text-center">
              <h1 className="text-pretty text-4xl font-semibold md:text-5xl lg:text-6xl mb-6">
                Comprehensive
                <span className="block text-primary">Digital Solutions</span>
              </h1>
              <p className="mt-6 text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed">
                From zero to launch: strategy, design, and development tailored to your goals. 
                We transform ideas into exceptional digital experiences that drive results.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Services Overview */}
        <SectionReveal delay={0.05}>
          <ServiceCards />
        </SectionReveal>

        {/* Process Section */}
        <SectionReveal delay={0.08}>
          <ProcessSection />
        </SectionReveal>

        {/* Capabilities */}
        <SectionReveal className="mx-auto max-w-6xl px-4" delay={0.12}>
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold md:text-4xl mb-4">Our capabilities</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                We offer a comprehensive range of digital services to help your business grow and succeed online.
              </p>
            </div>
            
            <Tilt>
              <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 md:p-12 overflow-hidden relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.2),transparent_50%)]" />
                </div>
                
                <div className="relative z-10">
                  <div className="grid gap-6 md:grid-cols-3">
                    {[
                      {
                        category: "Design & UX",
                        services: ["UI/UX Design", "Brand Identity", "Design Systems", "Prototyping", "User Research"]
                      },
                      {
                        category: "Development",
                        services: ["Web Applications", "Mobile Apps", "E-commerce", "APIs & Integrations", "Performance Optimization"]
                      },
                      {
                        category: "Strategy & Growth",
                        services: ["Digital Strategy", "SEO & Analytics", "Content Marketing", "Conversion Optimization", "A/B Testing"]
                      }
                    ].map((category, index) => (
                      <div key={category.category} className="space-y-4">
                        <h3 className="text-lg font-semibold text-primary">{category.category}</h3>
                        <div className="space-y-2">
                          {category.services.map((service) => (
                            <div key={service} className="flex items-center gap-2 text-sm text-zinc-300">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                              {service}
                            </div>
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

        {/* Technologies Section */}
        <SectionReveal delay={0.15}>
          <TechnologiesSection />
        </SectionReveal>

        {/* Packages Section */}
        <SectionReveal className="mx-auto max-w-6xl px-4 py-12" delay={0.18}>
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold md:text-4xl mb-4">Service packages</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                Predictable outcomes and timelines. Pick a package that fits your goals and budget.
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  name: "Starter",
                  price: "from $3k",
                  description: "Perfect for small businesses and startups looking to establish their online presence.",
                  points: ["1–2 pages", "Brand polish", "Basic animations", "Mobile responsive", "SEO basics", "1 month timeline"],
                  popular: false,
                  color: "from-blue-500 to-blue-600"
                },
                {
                  name: "Growth",
                  price: "from $8k",
                  description: "Ideal for growing businesses that need a comprehensive digital solution.",
                  points: ["5–8 pages/app screens", "Design system", "Advanced animations", "E-commerce integration", "Analytics setup", "2-3 month timeline"],
                  popular: true,
                  color: "from-primary to-primary/80"
                },
                {
                  name: "Custom",
                  price: "scope-based",
                  description: "For complex projects that require custom solutions and enterprise-level features.",
                  points: ["Web app or site", "Advanced integrations", "Analytics + A/B testing", "Performance optimization", "Ongoing support", "3-6 month timeline"],
                  popular: false,
                  color: "from-purple-500 to-purple-600"
                },
              ].map((pkg, idx) => (
                <Tilt key={pkg.name}>
                  <div className={`relative rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 will-change-transform hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)] ${
                    pkg.popular ? 'ring-2 ring-primary' : ''
                  }`}>
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                          Most Popular
                        </span>
                      </div>
                    )}
                    
                    <div className="text-center mb-6">
                      <div className={`inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r ${pkg.color} text-white text-2xl font-bold mb-4`}>
                        {pkg.name === "Starter" ? "🚀" : pkg.name === "Growth" ? "📈" : "⚡"}
                      </div>
                      <div className="text-xs uppercase tracking-wider text-primary/80 mb-2">{pkg.name}</div>
                      <div className="text-2xl font-bold text-white mb-2">{pkg.price}</div>
                      <p className="text-sm text-zinc-400">{pkg.description}</p>
                    </div>
                    
                    <ul className="space-y-3 mb-6">
                      {pkg.points.map((p) => (
                        <li key={p} className="flex items-center gap-2 text-sm text-zinc-400">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                          {p}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="text-center">
                      <a
                        href="/contact"
                        className={`inline-flex items-center justify-center rounded-lg px-6 py-3 text-white font-medium transition-all duration-300 hover:scale-105 ${
                          pkg.popular 
                            ? 'bg-primary hover:bg-primary/90' 
                            : 'border border-zinc-700 bg-transparent hover:bg-zinc-800'
                        }`}
                      >
                        Get started
                      </a>
                    </div>
                  </div>
                </Tilt>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Case Studies Section */}
        <SectionReveal delay={0.2}>
          <CaseStudiesSection />
        </SectionReveal>

        {/* Why Choose Us */}
        <SectionReveal className="mx-auto max-w-6xl px-4 pb-16" delay={0.22}>
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold md:text-4xl mb-4">Why choose us?</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                We combine technical expertise with creative vision to deliver exceptional results.
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { 
                  title: "Performance", 
                  description: "Core Web Vitals focused development for lightning-fast user experiences",
                  icon: "⚡",
                  color: "from-yellow-500 to-orange-600"
                },
                { 
                  title: "Accessibility", 
                  description: "WCAG AA compliant design ensuring your site works for everyone",
                  icon: "♿",
                  color: "from-green-500 to-emerald-600"
                },
                { 
                  title: "SEO", 
                  description: "Semantic, structured data and technical SEO for better search rankings",
                  icon: "🔍",
                  color: "from-blue-500 to-indigo-600"
                },
              ].map((i, index) => (
                <Tilt key={i.title}>
                  <div className="group rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                    <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${i.color} text-white text-2xl`}>
                      {i.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-primary transition-colors duration-300">{i.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{i.description}</p>
                  </div>
                </Tilt>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* CTA Section */}
        <SectionReveal delay={0.25}>
          <section className="mx-auto max-w-6xl px-4 py-16">
            <div className="text-center">
              <Tilt>
                <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 md:p-12">
                  <h2 className="text-3xl font-semibold md:text-4xl mb-4">
                    Ready to get started?
                  </h2>
                  <p className="text-zinc-300 mb-8 max-w-2xl mx-auto text-lg">
                    Let's discuss your project and see how we can help you achieve your digital goals.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                    >
                      Start Your Project
                    </a>
                    <a
                      href="/about"
                      className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-zinc-800 hover:scale-105"
                    >
                      Learn More About Us
                    </a>
                  </div>
                </div>
              </Tilt>
            </div>
          </section>
        </SectionReveal>
      </main>
      <SiteFooter />
    </>
  )
}
