import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Link from "next/link"
import {
  Stethoscope,
  Syringe,
  Scissors,
  FlaskConical,
  Heart,
  ShieldPlus,
  Bug,
  Sparkles,
  Calendar,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

const services = [
  {
    icon: Stethoscope,
    title: "General Health Checkup",
    description:
      "Complete physical examination including heart, lungs, eyes, ears, teeth, skin, and body condition assessment. We check vital signs and provide personalized health recommendations.",
    features: ["Full body examination", "Vital signs monitoring", "Health report card", "Dietary recommendations"],
  },
  {
    icon: Syringe,
    title: "Vaccination Programs",
    description:
      "Comprehensive vaccination schedules for puppies, kittens, and adult pets. We follow veterinary association guidelines to ensure optimal protection.",
    features: ["Core & non-core vaccines", "Puppy/Kitten packages", "Annual boosters", "Vaccination certificates"],
  },
  {
    icon: Scissors,
    title: "Surgical Services",
    description:
      "From routine spay/neuter procedures to advanced surgeries, our experienced team uses modern techniques and equipment for safe outcomes.",
    features: ["Spay & neuter", "Soft tissue surgery", "Orthopedic procedures", "Pre-surgical blood work"],
  },
  {
    icon: FlaskConical,
    title: "Laboratory & Diagnostics",
    description:
      "In-house laboratory for rapid results. Blood tests, urinalysis, X-rays, and ultrasound imaging to accurately diagnose your pet's condition.",
    features: ["Blood chemistry panels", "Complete blood count", "Digital X-rays", "Ultrasound imaging"],
  },
  {
    icon: Heart,
    title: "Emergency & Critical Care",
    description:
      "Immediate attention for urgent medical situations. Our team is trained to handle emergencies including trauma, poisoning, and acute illness.",
    features: ["Trauma management", "Poison treatment", "Fluid therapy", "Emergency stabilization"],
  },
  {
    icon: ShieldPlus,
    title: "Dental Care",
    description:
      "Professional dental cleanings, extractions, and oral health assessments. Dental disease affects 80% of pets by age 3 -- prevention is key.",
    features: ["Professional cleaning", "Dental X-rays", "Tooth extractions", "Oral health exams"],
  },
  {
    icon: Bug,
    title: "Parasite Prevention",
    description:
      "Protect your pet from fleas, ticks, heartworms, and intestinal parasites with our preventive care programs tailored to your pet's lifestyle.",
    features: ["Deworming treatments", "Flea & tick prevention", "Heartworm testing", "Customized prevention plans"],
  },
  {
    icon: Sparkles,
    title: "Grooming & Wellness",
    description:
      "Professional grooming services combined with wellness checks. We ensure your pet looks great and feels even better.",
    features: ["Bathing & styling", "Nail trimming", "Ear cleaning", "Skin & coat assessment"],
  },
]

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-background">
        <div className="bg-card py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center md:px-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Stethoscope className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
              Our Veterinary Services
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-muted-foreground">
              Comprehensive pet healthcare services delivered by experienced veterinarians using state-of-the-art equipment and compassionate care.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.title}
                  className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Calendar className="h-4 w-4" />
              Book an Appointment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
