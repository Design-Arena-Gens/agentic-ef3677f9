"use client"

import { motion } from 'framer-motion'

export function Trust() {
  const logos = ['Cl?nica Norte', 'SaludPlus', 'Hospital 360', 'MediCarex', 'Red Salud Pro']
  return (
    <section className="py-10">
      <div className="container-responsive">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
          Confiado por l?deres en salud
        </p>
        <div className="mt-6 grid grid-cols-2 items-center gap-4 opacity-70 sm:grid-cols-3 md:grid-cols-5">
          {logos.map((name, i) => (
            <motion.div
              key={name}
              className="card flex h-16 items-center justify-center text-sm"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              viewport={{ once: true }}
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
