const companies = [
  "Acme Corp",
  "GlobalTech",
  "Innovare",
  "DataFlow",
  "CloudPeak",
  "FinanceHub",
  "MediTech",
  "EduSmart",
  "RetailPro",
  "LogiTrack",
]

export function LogoMarquee() {
  return (
    <section className="border-y border-border/50 bg-secondary/30 py-10 overflow-hidden">
      <p className="mb-8 text-center text-sm text-muted-foreground">
        Empresas que ya trabajan con nosotros
      </p>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex animate-marquee whitespace-nowrap">
          {[...companies, ...companies].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="mx-10 flex items-center gap-2 text-muted-foreground/60 shrink-0"
            >
              <div className="h-6 w-6 rounded-md bg-muted-foreground/20" />
              <span className="text-base font-medium tracking-wide">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
