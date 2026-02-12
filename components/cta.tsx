import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="relative py-28 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <div className="relative rounded-2xl border border-border/50 bg-card p-12 sm:p-16 overflow-hidden">
          {/* Background glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full blur-3xl pointer-events-none"
            style={{ background: "hsl(210 100% 60% / 0.06)" }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Tienes una idea?
              <br />
              <span className="text-accent">Hagamosla realidad.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Cuentanos que necesitas y nosotros nos encargamos de crear el
              software perfecto para ti. Sin complicaciones.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 h-12 text-base"
              >
                Hablemos de tu Proyecto
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border/60 text-foreground hover:bg-secondary h-12 px-8 text-base"
              >
                info@nexasoft.com
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
