import { CheckCircle2 } from "lucide-react"

const highlights = [
  "Un equipo de profesionales con anos de experiencia creando software para todo tipo de empresas",
  "Trabajamos paso a paso contigo, manteniendote informado en cada etapa del proyecto",
  "Construimos software bien hecho, ordenado y listo para crecer junto con tu negocio",
  "Usamos siempre las mejores herramientas y tecnicas disponibles en el mercado",
]

export function About() {
  return (
    <section id="nosotros" className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Visual element */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card p-1">
              <div className="rounded-xl bg-secondary/50 p-8">
                {/* Code window simulation */}
                <div className="mb-6 flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-chart-4/60" />
                  <div className="h-3 w-3 rounded-full bg-accent/60" />
                  <span className="ml-3 text-xs text-muted-foreground font-mono">
                    tu-proyecto
                  </span>
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <p className="text-muted-foreground">
                    <span className="text-accent">{'Tu proyecto'}</span>{' '}
                    <span className="text-foreground">incluye</span>{' '}
                    <span className="text-accent">{'{'}</span>
                  </p>
                  <p className="pl-4 text-muted-foreground">
                    <span className="text-foreground">idea</span>
                    {': '}
                    <span className="text-chart-4">{'"Lo que tu imaginas"'}</span>
                  </p>
                  <p className="pl-4 text-muted-foreground">
                    <span className="text-foreground">tecnologia</span>
                    {': '}
                    <span className="text-chart-4">{'"La mejor disponible"'}</span>
                  </p>
                  <p className="pl-4 text-muted-foreground">
                    <span className="text-foreground">calidad</span>
                    {': '}
                    <span className="text-chart-4">{'"Profesional"'}</span>
                  </p>
                  <p className="pl-4 text-muted-foreground">
                    <span className="text-foreground">entrega</span>
                    {': '}
                    <span className="text-chart-4">{'"Siempre a tiempo"'}</span>
                  </p>
                  <p className="text-accent">{'}'}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="h-4 w-4 rounded-sm bg-accent/80" />
                    <span className="text-xs text-accent">Proyecto listo - Todo funciona</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative glow */}
            <div
              className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full blur-3xl pointer-events-none"
              style={{ background: "hsl(210 100% 60% / 0.08)" }}
              aria-hidden="true"
            />
          </div>

          {/* Content */}
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
              Sobre Nosotros
            </p>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Un equipo que entiende lo que tu negocio necesita
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Nos encanta la tecnologia, pero lo que mas nos importa es
              entender tu negocio. Creamos programas y aplicaciones que
              resuelven problemas reales y te hacen la vida mas facil.
            </p>

            <div className="mt-8 space-y-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
