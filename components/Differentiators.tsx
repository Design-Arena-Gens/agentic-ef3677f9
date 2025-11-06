"use client"

import { motion } from 'framer-motion'

const points = [
  {
    title: 'Abastecimiento sin quiebres',
    desc: 'Planificaci?n con datos hist?ricos, stock de seguridad y backorders priorizados.',
  },
  {
    title: 'Trazabilidad y calidad',
    desc: 'Lotes, fechas de vencimiento y documentaci?n regulatoria disponibles bajo demanda.',
  },
  {
    title: 'Mejores condiciones comerciales',
    desc: 'Consolidamos vol?menes para negociar precios y plazos preferenciales.',
  },
  {
    title: 'Asesor?a cl?nica y t?cnica',
    desc: 'Equipo experto para homologaciones, pruebas y estandarizaci?n de insumos.',
  },
]

export function Differentiators() {
  return (
    <section id="ventajas" className="py-16">
      <div className="container-responsive">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Diferenciales que impactan el resultado</h2>
          <p className="mt-3 text-slate-700">
            M?s que un proveedor: un socio estrat?gico que reduce riesgos y mejora la experiencia de tu red de salud.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              className="card p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-1 text-slate-700">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
