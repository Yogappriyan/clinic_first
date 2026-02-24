import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BookingCalendar } from "@/components/booking-calendar"
import { Calendar, Info } from "lucide-react"

export default function BookPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Book an Appointment</h1>
                <p className="text-sm text-muted-foreground">Select a day and time slot to schedule your visit</p>
              </div>
            </div>
          </div>

          <div className="mb-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            
          </div>

          <div className="rounded-xl border border-border bg-card p-5 shadow-sm md:p-6">
            <BookingCalendar />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
