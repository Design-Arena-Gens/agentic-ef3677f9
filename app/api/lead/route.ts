import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { company, name, email, phone, message } = body || {}

    if (!company || !name || !email) {
      return NextResponse.json({ ok: false, error: 'Faltan campos obligatorios' }, { status: 400 })
    }

    // En un entorno real, env?a un correo o guarda en una base de datos
    console.log('[Lead]', { company, name, email, phone, message, ts: new Date().toISOString() })

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ ok: false, error: 'Solicitud inv?lida' }, { status: 400 })
  }
}
