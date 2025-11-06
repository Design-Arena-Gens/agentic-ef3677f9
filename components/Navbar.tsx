"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/50 bg-white/70 backdrop-blur-md">
      <div className="container-responsive flex h-16 items-center justify-between">
        <Link href="#" className="flex items-center gap-2 font-semibold">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white shadow-glow">A</span>
          <span>Atlas Med Supply</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
          <a href="#categorias" className="hover:text-brand-700">Categor?as</a>
          <a href="#ventajas" className="hover:text-brand-700">Por qu? nosotros</a>
          <a href="#proceso" className="hover:text-brand-700">Proceso</a>
          <a href="#testimonios" className="hover:text-brand-700">Casos</a>
        </nav>

        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          href="#contacto"
          className="button-primary text-sm"
        >
          Solicitar cotizaci?n
        </motion.a>
      </div>
    </header>
  )
}
