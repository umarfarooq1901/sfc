import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContactForm } from "@/components/contact-form"
import { SectionReveal } from "@/components/motion/section-reveal"
import { Tilt } from "@/components/motion/tilt"
import { ContactInfo } from "@/components/contact/contact-info"
import { ContactMap } from "@/components/contact/contact-map"
import { FAQSection } from "@/components/contact/faq-section"

export default function ContactPage() {
  return (
    <>
      {/* <SiteHeader /> */}
      <main>
        {/* Hero Section */}
        <SectionReveal>
          <section className="relative mx-auto max-w-6xl px-4 py-14">
            <div className="text-center">
              <h1 className="text-pretty text-4xl font-semibold md:text-5xl lg:text-6xl">
                Let's Build Something
                <span className="block text-primary">Amazing Together</span>
              </h1>
              <p className="mt-6 text-xl text-zinc-300 max-w-3xl mx-auto">
                Ready to transform your ideas into reality? We're here to help you create 
                exceptional digital experiences that drive results.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Contact Form & Info Grid */}
        <SectionReveal delay={0.05}>
          <section className="mx-auto max-w-6xl px-4 py-12">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Contact Form */}
              <div>
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold">Send us a message</h2>
                  <p className="mt-2 text-zinc-400">
                    Tell us about your project and we'll get back to you within 24 hours.
                  </p>
                </div>
                <ContactForm />
              </div>

              {/* Contact Information */}
              <div>
                <ContactInfo />
              </div>
            </div>
          </section>
        </SectionReveal>

        {/* Interactive Map Section */}
        <SectionReveal delay={0.1}>
          <section className="mx-auto max-w-6xl px-4 py-12">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold">Find us around the world</h2>
              <p className="mt-2 text-zinc-400">
                We're a global team, but here are our main locations
              </p>
            </div>
            <ContactMap />
          </section>
        </SectionReveal>

        {/* FAQ Section */}
        <SectionReveal delay={0.15}>
          <section className="mx-auto max-w-6xl px-4 py-12">
            <FAQSection />
          </section>
        </SectionReveal>

        {/* Call to Action */}
        <SectionReveal delay={0.2}>
          <section className="mx-auto max-w-6xl px-4 py-16">
            <div className="text-center">
              <Tilt>
                <div className="rounded-2xl border border-zinc-800/70 bg-gradient-to-br from-zinc-950 to-zinc-900 p-8 md:p-12 transition-transform duration-300 will-change-transform hover:-translate-y-1 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                  <h2 className="text-3xl font-semibold md:text-4xl">
                    Ready to Start Your Project?
                  </h2>
                  <p className="mt-4 text-xl text-zinc-300 max-w-2xl mx-auto">
                    Let's discuss how we can help you achieve your goals and create something extraordinary.
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="mailto:hello@company.com"
                      className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                    >
                      Send us an email
                    </a>
                    <a
                      href="tel:+1234567890"
                      className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-white font-medium transition-all duration-300 hover:bg-zinc-800 hover:scale-105"
                    >
                      Call us directly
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
