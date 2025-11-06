import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://agentic-ef3677f9.vercel.app'),
  title: {
    default: 'Atlas Med Supply ? Material M?dico y Quir?rgico B2B',
    template: '%s ? Atlas Med Supply',
  },
  description:
    'Proveedor B2B de material m?dico y quir?rgico con entrega confiable, certificaciones y asesor?a experta. Mejora costos, disponibilidad y calidad cl?nica.',
  openGraph: {
    title: 'Atlas Med Supply ? Material M?dico y Quir?rgico B2B',
    description:
      'Proveedor B2B de material m?dico y quir?rgico con entrega confiable, certificaciones y asesor?a experta.',
    url: 'https://agentic-ef3677f9.vercel.app',
    siteName: 'Atlas Med Supply',
    type: 'website',
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlas Med Supply ? Material M?dico y Quir?rgico B2B',
    description:
      'Proveedor B2B de material m?dico y quir?rgico con entrega confiable, certificaciones y asesor?a experta.',
  },
  icons: { icon: [ { url: '/favicon.ico' } ] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
