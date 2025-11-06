"use client"

import { motion } from 'framer-motion'

export function CTA() {
  return (
    <section className="py-16">
      <div className="container-responsive">
        <div className="relative overflow-hidden rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-8 shadow-glow">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-brand-200/50 blur-3xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          />
          <h3 className="text-2xl font-bold text-slate-900">Listos para optimizar tu abastecimiento</h3>
          <p className="mt-2 text-slate-700">
            Agenda una llamada y recibe una propuesta con niveles de servicio y condiciones comerciales.
          </p>
          <div className="mt-6">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#contacto"
              className="button-primary"
            >
              Iniciar evaluaci?n sin costo
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
