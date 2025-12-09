"use client"

import { ContactForm } from "@/src/components/common/contact-form"
import { Header } from "@/src/components/layout/header"
import { Footer } from "@/src/components/layout/footer"
import { Mail, Phone, MapPin } from "lucide-react"

export function ContactClientPage() {
  return (
    <>
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/90 to-secondary/90 text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Get In Touch</h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Have questions? We'd love to hear from you. Contact us and let's discuss your educational goals.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Email</h3>
                    <p className="text-foreground/70">info@lams.ac</p>
                    <p className="text-foreground/70 text-sm">We'll respond within 24 hours</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary/10">
                      <Phone className="h-6 w-6 text-secondary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Phone</h3>
                    <p className="text-foreground/70">+44 (0) 123 456 789</p>
                    <p className="text-foreground/70 text-sm">Mon-Fri, 9am-5pm GMT</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Office</h3>
                    <p className="text-foreground/70">LAMS Academy</p>
                    <p className="text-foreground/70 text-sm">London, United Kingdom</p>
                  </div>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {[
                {
                  q: "What is the admission process?",
                  a: "Our admission process is simple and straightforward. Visit our Admission page to learn more about requirements and application steps.",
                },
                {
                  q: "Do you offer financial aid?",
                  a: "Yes, we offer scholarships and flexible payment plans. Contact our admissions team for more details.",
                },
                {
                  q: "Can I study part-time?",
                  a: "All our courses are designed for flexible learning. Study at your own pace and schedule.",
                },
                {
                  q: "What are the course durations?",
                  a: "Course durations vary from short-term certificates (4-8 weeks) to comprehensive programs (6-12 months).",
                },
              ].map((faq, i) => (
                <div key={i} className="bg-white p-6 rounded-lg border border-border">
                  <h3 className="font-bold text-lg mb-2 text-foreground">{faq.q}</h3>
                  <p className="text-foreground/70">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
