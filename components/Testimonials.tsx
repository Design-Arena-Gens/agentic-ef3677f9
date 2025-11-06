"use client"

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote:
      'Reducimos quiebres a casi cero y mejoramos condiciones comerciales en tres meses. El equipo responde r?pido y con respaldo t?cnico.',
    author: 'Dra. Laura M?ndez ? Directora Cl?nica, Red Salud Pro',
  },
  {
    quote:
      'La estandarizaci?n del cat?logo y la trazabilidad por lote nos dio control y tranquilidad operacional.',
    author: 'Ing. Carlos Duarte ? Abastecimiento, Hospital 360',
  },
]

export function Testimonials() {
  return (
    <section id="testimonios" className="py-16">
      <div className="container-responsive">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Resultados que generan confianza</h2>
          <p className="mt-3 text-slate-700">Casos reales de mejora en continuidad y costos.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              className="card p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              viewport={{ once: true }}
            >
              <p className="text-slate-800">?{t.quote}?</p>
              <footer className="mt-3 text-sm text-slate-600">{t.author}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
