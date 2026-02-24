"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import {
  ClipboardList,
  Search,
  Phone,
  PawPrint,
  Calendar,
  Clock,
  User,
  Loader2,
  XCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Appointment {
  id: string
  owner_name: string
  phone: string
  pet_name: string
  pet_type: string
  service: string
  appointment_date: string
  appointment_time: string
  status: string
  created_at: string
}

export default function MyAppointmentPage() {
  const [phone, setPhone] = useState("")
  const [appointment, setAppointment] = useState<Appointment | null>(null)
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [cancelling, setCancelling] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.length !== 10 || !/^\d{10}$/.test(phone)) {
      toast.error("Please enter a valid 10-digit mobile number")
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from("appointments")
      .select("*")
      .eq("phone", phone)
      .in("status", ["pending", "approved"])
      .order("created_at", { ascending: false })
      .limit(1)

    setAppointment(data && data.length > 0 ? data[0] : null)
    setSearched(true)
    setLoading(false)
  }

  const handleCancel = async () => {
    if (!appointment) return
    setCancelling(true)
    const supabase = createClient()
    const { error } = await supabase
      .from("appointments")
      .update({ status: "cancelled" })
      .eq("id", appointment.id)

    if (error) {
      toast.error("Failed to cancel appointment")
    } else {
      toast.success("Appointment cancelled successfully")
      setAppointment(null)
    }
    setCancelling(false)
  }

  const statusStyles: Record<string, string> = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  }

  const statusIcons: Record<string, React.ReactNode> = {
    pending: <AlertCircle className="h-3.5 w-3.5" />,
    approved: <CheckCircle2 className="h-3.5 w-3.5" />,
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-lg px-4 py-10 md:px-6 md:py-14">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <ClipboardList className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">My Appointment</h1>
            <p className="mt-1 text-sm text-muted-foreground">Enter your mobile number to view your active appointment</p>
          </div>

          <form onSubmit={handleSearch} className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
              <Phone className="h-4 w-4 text-primary" />
              Mobile Number
            </label>
            <div className="flex gap-3">
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                placeholder="Enter 10-digit number"
              />
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                Search
              </button>
            </div>
          </form>

          {searched && !appointment && (
            <div className="mt-6 rounded-xl border border-border bg-card p-8 text-center">
              <ClipboardList className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" />
              <p className="font-medium text-foreground">No active appointment found</p>
              <p className="mt-1 text-sm text-muted-foreground">You don't have any pending or approved appointments with this number.</p>
            </div>
          )}

          {appointment && (
            <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-semibold text-foreground">Appointment Details</h2>
                <span className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
                  statusStyles[appointment.status] || "bg-muted text-muted-foreground"
                )}>
                  {statusIcons[appointment.status]}
                  {appointment.status}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-sm">
                  <User className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">Owner:</span>
                  <span className="font-medium text-foreground">{appointment.owner_name}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <PawPrint className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">Pet:</span>
                  <span className="font-medium text-foreground">{appointment.pet_name} ({appointment.pet_type})</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium text-foreground">
                    {new Date(appointment.appointment_date + "T00:00:00").toLocaleDateString("en-US", {
                      weekday: "long", month: "long", day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">Time:</span>
                  <span className="font-medium text-foreground">{appointment.appointment_time}</span>
                </div>
              </div>
              <button
                onClick={handleCancel}
                disabled={cancelling}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
              >
                {cancelling ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                {cancelling ? "Cancelling..." : "Cancel Appointment"}
              </button>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
