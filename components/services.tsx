"use client"

import {
  Globe,
  Smartphone,
  Brain,
  Cloud,
  ShieldCheck,
  BarChart3,
} from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Paginas y Sistemas Web",
    description:
      "Creamos sitios web y plataformas en linea que se ven bien en cualquier pantalla, ya sea computadora, tablet o celular.",
  },
  {
    icon: Smartphone,
    title: "Apps para Celular",
    description:
      "Desarrollamos aplicaciones para iPhone y Android que son faciles de usar y funcionan rapido.",
  },
  {
    icon: Brain,
    title: "Inteligencia Artificial",
    description:
      "Hacemos que tu negocio sea mas inteligente con sistemas que aprenden, automatizan tareas repetitivas y te ayudan a tomar mejores decisiones.",
  },
  {
    icon: Cloud,
    title: "Servicios en la Nube",
    description:
      "Guardamos y gestionamos tus datos de forma segura en internet para que puedas acceder a ellos desde donde sea, siempre disponibles.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad Digital",
    description:
      "Protegemos tu negocio de ataques y robos de informacion para que tu y tus clientes esten siempre seguros.",
  },
  {
    icon: BarChart3,
    title: "Software para tu Empresa",
    description:
      "Creamos programas a la medida para organizar tus ventas, clientes, inventario y todo lo que necesite tu negocio.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            A que nos dedicamos
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Creamos el software que
            <br />
            tu negocio necesita
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            No importa el tipo de proyecto: te ayudamos a llevar tu idea
            a una herramienta digital que funcione y sea facil de usar.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-xl border border-border/50 bg-card p-8 transition-all duration-300 hover:border-accent/30 hover:bg-card/80"
            >
              <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-10">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-secondary">
                  <service.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
