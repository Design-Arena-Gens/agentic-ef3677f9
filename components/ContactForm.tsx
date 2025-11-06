"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Error')
      setStatus('success')
      setMessage('Recibimos tu solicitud. Te contactaremos en breve.')
      form.reset()
    } catch (err) {
      setStatus('error')
      setMessage('No pudimos enviar el formulario. Intenta nuevamente.')
    }
  }

  return (
    <section id="contacto" className="py-16">
      <div className="container-responsive">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Solicita una evaluaci?n y cotizaci?n</h2>
          <p className="mt-3 text-slate-700">
            Cu?ntanos sobre tu red y necesidades. Respondemos en menos de 24 horas h?biles.
          </p>
        </div>

        <motion.form onSubmit={onSubmit} className="card grid gap-4 p-6 md:grid-cols-2">
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Empresa o instituci?n</label>
            <input name="company" required placeholder="Nombre de la empresa" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-300" />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Nombre completo</label>
            <input name="name" required placeholder="Tu nombre" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-300" />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input type="email" name="email" required placeholder="correo@empresa.com" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-300" />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Tel?fono</label>
            <input name="phone" placeholder="+34 900 000 000" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-300" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-slate-700">Mensaje</label>
            <textarea name="message" rows={4} placeholder="Cu?ntanos qu? necesitas abastecer, vol?menes, plazos?" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-300" />
          </div>
          <div className="md:col-span-2 flex items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Protegemos tus datos. Solo los usaremos para contactarte seg?n nuestra pol?tica.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={status === 'loading'}
              className="button-primary"
            >
              {status === 'loading' ? 'Enviando?' : 'Enviar solicitud'}
            </motion.button>
          </div>

          {message && (
            <div className={`md:col-span-2 text-sm ${status === 'success' ? 'text-green-700' : 'text-red-700'}`}>
              {message}
            </div>
          )}
        </motion.form>
      </div>
    </section>
  )
}
