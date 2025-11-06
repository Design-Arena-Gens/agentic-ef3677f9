"use client"

import { motion } from 'framer-motion'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Trust } from '../components/Trust'
import { Categories } from '../components/Categories'
import { Differentiators } from '../components/Differentiators'
import { Process } from '../components/Process'
import { Testimonials } from '../components/Testimonials'
import { CTA } from '../components/CTA'
import { ContactForm } from '../components/ContactForm'
import { Footer } from '../components/Footer'

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-white to-brand-50/40">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <Trust />
        <Categories />
        <Differentiators />
        <Process />
        <Testimonials />
        <CTA />
        <ContactForm />
      </main>

      <Footer />

      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[500px] blur-3xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6 }}
        style={{
          background:
            'radial-gradient(600px 200px at 20% 10%, rgba(69,159,255,0.25), transparent 60%), radial-gradient(500px 200px at 80% -10%, rgba(34,197,94,0.2), transparent 60%)',
        }}
      />
    </div>
  )
}
