import {
  Stethoscope,
  Syringe,
  Scissors,
  FlaskConical,
  Heart,
  ShieldPlus,
} from "lucide-react"

const features = [
  {
    icon: Stethoscope,
    title: "General Checkups",
    description: "Comprehensive wellness exams to keep your pets healthy and happy.",
  },
  {
    icon: Syringe,
    title: "Vaccinations",
    description: "Complete vaccination programs for dogs, cats, and other pets.",
  },
  {
    icon: Scissors,
    title: "Surgery & Dental",
    description: "Advanced surgical and dental procedures with modern equipment.",
  },
  {
    icon: FlaskConical,
    title: "Lab & Diagnostics",
    description: "In-house laboratory for quick and accurate test results.",
  },
  {
    icon: Heart,
    title: "Emergency Care",
    description: "Immediate attention for urgent medical situations.",
  },
  {
    icon: ShieldPlus,
    title: "Preventive Care",
    description: "Deworming, flea treatment, and nutritional counseling.",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-balance text-2xl font-bold text-foreground md:text-3xl">
            Complete Pet Healthcare
          </h2>
          <p className="mt-2 text-muted-foreground">
            Everything your pet needs under one roof
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {f.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
