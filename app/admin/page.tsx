"use client"

import { useState, useEffect, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  Loader2,
  Calendar,
  Clock,
  Trash2,
  Ban,
  CheckCircle2,
  User,
  Phone,
  PawPrint,
  AlertCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

const TIME_SLOTS = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
]

function getNext5Days(): Date[] {
  const days: Date[] = []
  const now = new Date()
  for (let i = 0; i < 5; i++) {
    const d = new Date(now)
    d.setDate(now.getDate() + i)
    days.push(d)
  }
  return days
}

function formatDate(d: Date): string {
  return d.toISOString().split("T")[0]
}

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

interface Block {
  id: string
  block_type: string
  block_date: string
  time_slot: string | null
}

// Admin Login Form - password is NEVER stored client-side, only sent to server API
function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const res = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()

      if (data.success) {
        toast.success("Welcome, Admin!")
        onSuccess()
      } else {
        setError(data.message || "Invalid password")
      }
    } catch {
      setError("Server error. Please try again.")
    }
    setLoading(false)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-20">
        <div className="w-full max-w-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-foreground">
              <ShieldCheck className="h-7 w-7 text-background" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Admin Access</h1>
            <p className="mt-1 text-sm text-muted-foreground">Enter your admin password to continue</p>
          </div>
          <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
              <Lock className="h-4 w-4 text-primary" />
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                placeholder="Enter admin password"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {error && (
              <p className="mt-2 flex items-center gap-1 text-sm text-destructive">
                <AlertCircle className="h-3.5 w-3.5" />
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              {loading ? "Verifying..." : "Access Dashboard"}
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Admin access is secured via server-side authentication. Contact the clinic owner for credentials.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

// Admin Dashboard
function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [days] = useState(getNext5Days)
  const [selectedDay, setSelectedDay] = useState(0)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [blocks, setBlocks] = useState<Block[]>([])
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)

  const dateStrings = days.map(formatDate)
  const currentDate = formatDate(days[selectedDay])

  const fetchAll = useCallback(async () => {
    const supabase = createClient()

    // Cleanup old data (older than 24 hours)
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yStr = formatDate(yesterday)

    await supabase.from("appointments").delete().lt("appointment_date", yStr)
    await supabase.from("admin_blocks").delete().lt("block_date", yStr)

    // Fetch appointments (only pending & approved, not cancelled)
    const { data: appts } = await supabase
      .from("appointments")
      .select("*")
      .in("appointment_date", dateStrings)
      .in("status", ["pending", "approved"])
      .order("appointment_date", { ascending: true })
      .order("appointment_time", { ascending: true })

    const { data: blockData } = await supabase
      .from("admin_blocks")
      .select("*")
      .in("block_date", dateStrings)

    const c: Record<string, number> = {}
    appts?.forEach((a) => {
      const key = `${a.appointment_date}_${a.appointment_time}`
      c[key] = (c[key] || 0) + 1
    })

    setAppointments(appts || [])
    setBlocks(blockData || [])
    setCounts(c)
    setLoading(false)
  }, [dateStrings])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const toggleDayBlock = async (date: string) => {
    const supabase = createClient()
    const existing = blocks.find((b) => b.block_type === "day" && b.block_date === date)
    if (existing) {
      await supabase.from("admin_blocks").delete().eq("id", existing.id)
      toast.success("Day unblocked")
    } else {
      await supabase.from("admin_blocks").insert({ block_type: "day", block_date: date })
      toast.success("Day blocked")
    }
    fetchAll()
  }

  const toggleSlotBlock = async (date: string, time: string) => {
    const supabase = createClient()
    const existing = blocks.find(
      (b) => b.block_type === "slot" && b.block_date === date && b.time_slot === time
    )
    if (existing) {
      await supabase.from("admin_blocks").delete().eq("id", existing.id)
      toast.success("Slot unblocked")
    } else {
      await supabase.from("admin_blocks").insert({ block_type: "slot", block_date: date, time_slot: time })
      toast.success("Slot blocked")
    }
    fetchAll()
  }

  const deleteAppointment = async (id: string) => {
    const supabase = createClient()
    await supabase.from("appointments").delete().eq("id", id)
    toast.success("Appointment deleted")
    fetchAll()
  }

  const approveAppointment = async (id: string) => {
    const supabase = createClient()
    await supabase.from("appointments").update({ status: "approved" }).eq("id", id)
    toast.success("Appointment approved")
    fetchAll()
  }

  const isDayBlocked = (date: string) =>
    blocks.some((b) => b.block_type === "day" && b.block_date === date)

  const isSlotBlocked = (date: string, time: string) =>
    blocks.some(
      (b) =>
        (b.block_type === "day" && b.block_date === date) ||
        (b.block_type === "slot" && b.block_date === date && b.time_slot === time)
    )

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" })
    onLogout()
  }

  const currentAppts = appointments.filter((a) => a.appointment_date === currentDate)

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
          {/* Header */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground">
                <ShieldCheck className="h-5 w-5 text-background" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-xs text-muted-foreground">Manage appointments & schedule</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>

          {/* Day Tabs */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {days.map((day, i) => {
              const date = formatDate(day)
              const dayBlocked = isDayBlocked(date)
              return (
                <button
                  key={i}
                  onClick={() => setSelectedDay(i)}
                  className={cn(
                    "flex min-w-[110px] flex-col items-center rounded-xl px-4 py-3 text-sm font-medium transition-all",
                    i === selectedDay
                      ? "bg-primary text-primary-foreground shadow-md"
                      : dayBlocked
                      ? "border border-border bg-muted text-muted-foreground opacity-60"
                      : "border border-border bg-card text-muted-foreground hover:border-primary/30 hover:bg-accent"
                  )}
                >
                  <Calendar className={cn("mb-1 h-4 w-4", i === selectedDay ? "text-primary-foreground" : "text-primary")} />
                  <span className="text-xs font-normal">
                    {day.toLocaleDateString("en-US", { weekday: "short" })}
                  </span>
                  <span className="text-base font-bold">
                    {day.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                  {dayBlocked && <span className="text-[10px]">Blocked</span>}
                </button>
              )
            })}
          </div>

          {/* Block Day Toggle */}
          <div className="mb-6 flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                {days[selectedDay].toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </h3>
              <p className="text-xs text-muted-foreground">Toggle to block/unblock the entire day</p>
            </div>
            <button
              onClick={() => toggleDayBlock(currentDate)}
              className={cn(
                "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                isDayBlocked(currentDate)
                  ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
                  : "bg-primary/10 text-primary hover:bg-primary/20"
              )}
            >
              <Ban className="h-4 w-4" />
              {isDayBlocked(currentDate) ? "Unblock Day" : "Block Day"}
            </button>
          </div>

          {/* Slot Grid */}
          <div className="mb-8">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Time Slot Management</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {TIME_SLOTS.map((time) => {
                const blocked = isSlotBlocked(currentDate, time)
                const count = counts[`${currentDate}_${time}`] || 0
                return (
                  <button
                    key={time}
                    onClick={() => toggleSlotBlock(currentDate, time)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-xl border-2 px-4 py-4 text-sm transition-all",
                      blocked
                        ? "border-destructive/30 bg-destructive/5 text-destructive"
                        : "border-primary/20 bg-primary/5 text-foreground hover:border-primary hover:shadow-md"
                    )}
                  >
                    <Clock className={cn("h-5 w-5", blocked ? "text-destructive" : "text-primary")} />
                    <span className="text-base font-semibold">{time}</span>
                    <span className="text-xs">
                      {blocked ? "Blocked" : `${count}/2 booked`}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Appointments Table */}
          <div className="rounded-xl border border-border bg-card shadow-sm">
            <div className="border-b border-border p-4">
              <h3 className="text-base font-semibold text-foreground">
                Appointments for {days[selectedDay].toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </h3>
              <p className="text-xs text-muted-foreground">{currentAppts.length} active appointment(s)</p>
            </div>
            {currentAppts.length === 0 ? (
              <div className="p-8 text-center">
                <Calendar className="mx-auto mb-2 h-8 w-8 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">No appointments for this day</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Owner</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Mobile</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Pet</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Time</th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentAppts.map((a) => (
                      <tr key={a.id} className="border-b border-border last:border-0">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-primary" />
                            <span className="font-medium text-foreground">{a.owner_name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Phone className="h-3.5 w-3.5" />
                            {a.phone}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <PawPrint className="h-3.5 w-3.5 text-primary" />
                            <span className="text-foreground">{a.pet_name}</span>
                            <span className="text-xs text-muted-foreground">({a.pet_type})</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2 text-foreground">
                            <Clock className="h-3.5 w-3.5 text-primary" />
                            {a.appointment_time}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium capitalize",
                            a.status === "approved"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-amber-200 bg-amber-50 text-amber-700"
                          )}>
                            {a.status === "approved" ? <CheckCircle2 className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                            {a.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            {a.status === "pending" && (
                              <button
                                onClick={() => approveAppointment(a.id)}
                                className="rounded-lg bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20"
                                title="Approve"
                              >
                                <CheckCircle2 className="h-4 w-4" />
                              </button>
                            )}
                            <button
                              onClick={() => deleteAppointment(a.id)}
                              className="rounded-lg bg-destructive/10 p-2 text-destructive transition-colors hover:bg-destructive/20"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    // Check if already authenticated via HTTP-only cookie
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated) setAuthenticated(true)
      })
      .catch(() => {})
      .finally(() => setChecking(false))
  }, [])

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />
  }

  return <AdminDashboard onLogout={() => setAuthenticated(false)} />
}
