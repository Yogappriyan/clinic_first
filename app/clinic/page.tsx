import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"
import Link from "next/link"
import {
  Building2,
  Calendar,
  ArrowRight,
  Stethoscope,
  GraduationCap,
  Award,
  Heart,
} from "lucide-react"

const galleryImages = [
  {
    src: "/images/clinic-reception.jpg",
    alt: "Modern reception area at PawCare Clinic",
    title: "Reception & Waiting Area",
    description: "Our spacious, pet-friendly reception is designed to keep your pets calm and comfortable while you wait.",
  },
  {
    src: "/images/clinic-exam-room.jpg",
    alt: "Veterinary examination room with modern equipment",
    title: "Examination Room",
    description: "Fully equipped examination rooms with the latest diagnostic tools for thorough pet checkups.",
  },
  {
    src: "/images/clinic-surgery.jpg",
    alt: "Advanced surgery room at PawCare",
    title: "Surgery Suite",
    description: "State-of-the-art surgical facility with advanced monitoring equipment for safe procedures.",
  },
  {
    src: "/images/clinic-lab.jpg",
    alt: "In-house laboratory for quick diagnostics",
    title: "Diagnostic Laboratory",
    description: "In-house laboratory capable of running blood work, urinalysis, and other tests for rapid results.",
  },
]

const doctors = [
  {
    name: "Dr. Priya Sharma",
    role: "Chief Veterinarian",
    specialization: "Small Animal Medicine & Surgery",
    experience: "12+ years",
    image: "/images/doctor-with-pet.jpg",
  },
  {
    name: "Dr. Arjun Mehta",
    role: "Senior Veterinarian",
    specialization: "Orthopedics & Emergency Care",
    experience: "8+ years",
    image: "/images/doctor-team.jpg",
  },
]

export default function ClinicPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-background">
        {/* Header */}
        <div className="bg-card py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center md:px-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
              Inside Our Clinic
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-muted-foreground">
              Take a virtual tour of our modern veterinary facility and meet the dedicated team behind PawCare.
            </p>
          </div>
        </div>

        {/* Gallery */}
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground">
            Our Facility
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {galleryImages.map((img) => (
              <div key={img.title} className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-foreground">{img.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {img.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Doctors */}
        <section className="bg-card py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <h2 className="mb-8 text-center text-2xl font-bold text-foreground">
              Meet Our Doctors
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {doctors.map((doc) => (
                <div key={doc.name} className="flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm sm:flex-row">
                  <div className="relative aspect-square w-full sm:w-48 shrink-0">
                    <Image
                      src={doc.image}
                      alt={`${doc.name} - ${doc.role}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-5">
                    <h3 className="text-lg font-bold text-foreground">{doc.name}</h3>
                    <p className="mt-0.5 text-sm font-medium text-primary">{doc.role}</p>
                    <div className="mt-3 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Stethoscope className="h-4 w-4 text-primary" />
                        {doc.specialization}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <GraduationCap className="h-4 w-4 text-primary" />
                        {doc.experience} experience
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Award className="h-4 w-4 text-primary" />
                        Licensed Veterinarian
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "5000+", label: "Happy Pets Treated" },
              { value: "15+", label: "Years of Experience" },
              { value: "24/7", label: "Emergency Support" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-card p-6 text-center transition-all hover:shadow-md">
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-card py-12">
          <div className="mx-auto max-w-7xl px-4 text-center md:px-6">
            <Heart className="mx-auto mb-3 h-8 w-8 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Ready to Visit Us?</h2>
            <p className="mt-2 text-muted-foreground">Book an appointment today and experience the PawCare difference.</p>
            <Link
              href="/book"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
