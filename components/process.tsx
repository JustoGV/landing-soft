import { MessageSquare, Lightbulb, Code2, Rocket } from "lucide-react"

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Conversamos",
    description:
      "Primero nos sentamos contigo a escuchar. Queremos entender que necesitas, que problemas tienes y que resultado esperas.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Disenamos la Solucion",
    description:
      "Te mostramos como se vera y funcionara tu software antes de construirlo, para que des tu opinion y lo ajustemos juntos.",
  },
  {
    icon: Code2,
    number: "03",
    title: "Lo Construimos",
    description:
      "Empezamos a crear tu software por partes, mostrandote avances cada poco tiempo para que veas como va tomando forma.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Entrega y Acompanamiento",
    description:
      "Te entregamos tu software funcionando y te seguimos acompanando para resolver cualquier duda o mejora que necesites.",
  },
]

export function Process() {
  return (
    <section id="proceso" className="relative py-28 px-6 border-t border-border/50">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            Como Trabajamos
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            De tu idea a un software real, paso a paso
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Trabajamos de forma clara y organizada. En cada paso del camino,
            tu sabes exactamente que estamos haciendo y por que.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="relative group">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/50 bg-secondary transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                  <step.icon className="h-5 w-5 text-accent" />
                </div>
                <span className="font-mono text-2xl font-bold text-border">
                  {step.number}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
