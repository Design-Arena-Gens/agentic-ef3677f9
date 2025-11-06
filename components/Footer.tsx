export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/60 bg-white/60">
      <div className="container-responsive py-10 text-sm text-slate-600 grid gap-6 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">A</span>
            <span>Atlas Med Supply</span>
          </div>
          <p className="mt-3 max-w-prose">
            Suministramos material m?dico y quir?rgico a hospitales, cl?nicas y redes de salud con cobertura nacional.
          </p>
        </div>
        <div className="md:justify-self-end">
          <p className="font-semibold text-slate-800">Contacto</p>
          <p>ventas@atlasmed.supply</p>
          <p>+34 900 000 000</p>
          <p className="mt-4">? {new Date().getFullYear()} Atlas Med Supply. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
