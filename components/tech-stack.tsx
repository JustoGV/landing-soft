"use client"

const technologies = [
  { name: "React", category: "Interfaces" },
  { name: "Next.js", category: "Interfaces" },
  { name: "TypeScript", category: "Interfaces" },
  { name: "Node.js", category: "Servidor" },
  { name: "Python", category: "Servidor" },
  { name: "Go", category: "Servidor" },
  { name: "PostgreSQL", category: "Datos" },
  { name: "Redis", category: "Datos" },
  { name: "MongoDB", category: "Datos" },
  { name: "AWS", category: "Nube" },
  { name: "Docker", category: "Infraestructura" },
  { name: "Kubernetes", category: "Infraestructura" },
  { name: "TensorFlow", category: "Inteligencia Artificial" },
  { name: "GraphQL", category: "Conexiones" },
  { name: "Terraform", category: "Infraestructura" },
]

export function TechStack() {
  return (
    <section className="relative py-28 px-6 border-t border-border/50">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            Herramientas
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Usamos las mejores herramientas del mercado
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Elegimos las tecnologias mas confiables y modernas para que tu
            software funcione rapido, sea seguro y pueda crecer con tu negocio.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group flex items-center gap-2 rounded-lg border border-border/50 bg-card px-4 py-2.5 transition-all duration-200 hover:border-accent/30 hover:bg-secondary/50"
            >
              <div className="h-2 w-2 rounded-full bg-accent/60 transition-colors group-hover:bg-accent" />
              <span className="text-sm font-medium text-foreground">{tech.name}</span>
              <span className="text-xs text-muted-foreground">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
