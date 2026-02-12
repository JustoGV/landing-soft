import Link from "next/link"

const footerLinks = {
  "A que nos dedicamos": [
    "Paginas Web",
    "Apps para Celular",
    "Inteligencia Artificial",
    "Servicios en la Nube",
    "Seguridad Digital",
    "Software a Medida",
  ],
  Empresa: [
    "Sobre Nosotros",
    "Nuestro Equipo",
    "Trabaja con Nosotros",
    "Blog",
  ],
  Legal: [
    "Privacidad",
    "Terminos",
    "Cookies",
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                <span className="text-sm font-bold text-accent-foreground">N</span>
              </div>
              <span className="text-lg font-semibold tracking-tight text-foreground">
                NexaSoft
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Convertimos tus ideas en software que funciona.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-sm font-semibold text-foreground">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 NexaSoft. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <Link
                key={social}
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
