"use client"

import { motion } from 'framer-motion'

const items = [
  {
    title: 'Descartables y protecci?n',
    desc: 'Guantes, mascarillas, batas, campos est?riles, cofias.',
  },
  {
    title: 'Instrumental y suturas',
    desc: 'Suturas, pinzas, bistur?es, separadores, material quir?rgico.',
  },
  {
    title: 'Dispositivos y monitoreo',
    desc: 'Monitores, cat?teres, c?nulas, jeringas y equipos asociados.',
  },
  {
    title: 'Esterilizaci?n y log?stica',
    desc: 'Bolsas, indicadores, contenedores, almacenamiento y trazabilidad.',
  },
]

export function Categories() {
  return (
    <section id="categorias" className="py-16">
      <div className="container-responsive">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Cat?logo integral con certificaci?n</h2>
          <p className="mt-3 text-slate-700">
            Selecci?n curada de fabricantes auditados con documentaci?n regulatoria actualizada. Consolidamos compras para mejorar condiciones y continuidad.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              className="card p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              viewport={{ once: true }}
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-700">?</span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{it.title}</h3>
                  <p className="mt-1 text-slate-700">{it.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
