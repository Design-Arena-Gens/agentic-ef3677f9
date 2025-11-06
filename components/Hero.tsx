"use client"

import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-responsive grid gap-10 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col justify-center">
          <span className="badge-soft w-fit">Proveedor B2B confiable</span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Material m?dico y quir?rgico que optimiza costos, disponibilidad y resultados.
          </h1>
          <p className="mt-4 text-lg text-slate-700">
            Integrador de confianza con cat?logo certificado, abastecimiento continuo y asesor?a experta. Menos quiebres, mejores precios, mayor seguridad cl?nica.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} href="#contacto" className="button-primary">
              Solicitar cotizaci?n
            </motion.a>
            <a href="#ventajas" className="inline-flex items-center rounded-full px-6 py-3 font-medium text-brand-700 hover:underline">
              Ver ventajas competitivas ?
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 text-center md:text-left">
            {[
              { label: 'Entregas a tiempo', value: '98.7%' },
              { label: 'Cobertura nacional', value: '24/7' },
              { label: 'Clientes B2B', value: '+250' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="card p-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                viewport={{ once: true }}
              >
                <div className="text-2xl font-bold text-slate-900">{item.value}</div>
                <div className="text-xs uppercase tracking-wide text-slate-500">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-glow">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(600px 300px at 70% 10%, rgba(69,159,255,0.15), transparent), radial-gradient(600px 300px at 20% 90%, rgba(34,197,94,0.12), transparent)',
              }}
            />
            <div className="absolute inset-6 grid grid-cols-2 gap-4">
              {['Guantes est?riles', 'Suturas', 'Cat?teres', 'Batas quir?rgicas', 'Monitores', 'Jeringas'].map((label, idx) => (
                <motion.div
                  key={label}
                  className="card flex items-center justify-center text-sm font-medium"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * idx }}
                >
                  {label}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
