"use client"

import { motion } from 'framer-motion'

const steps = [
  {
    title: 'Diagn?stico',
    desc: 'Analizamos demanda, homologaciones y cobertura actual para detectar oportunidades.',
  },
  {
    title: 'Propuesta',
    desc: 'Dise?amos un plan de abastecimiento con niveles de servicio y precios objetivo.',
  },
  {
    title: 'Implementaci?n',
    desc: 'Onboarding, integraci?n log?stica y dashboard de cumplimiento en tiempo real.',
  },
  {
    title: 'Optimizaci?n continua',
    desc: 'Revisiones trimestrales para mejorar mix, condiciones y experiencia cl?nica.',
  },
]

export function Process() {
  return (
    <section id="proceso" className="py-16">
      <div className="container-responsive">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Un proceso ?gil y predecible</h2>
          <p className="mt-3 text-slate-700">De la evaluaci?n al abastecimiento constante sin fricciones.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              className="card p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              viewport={{ once: true }}
            >
              <div className="text-xs font-semibold text-brand-700">Paso {i + 1}</div>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-1 text-slate-700">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
