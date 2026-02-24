"use client"

import { useState, useEffect, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import {
  Calendar,
  Clock,
  User,
  Phone,
  PawPrint,
  Check,
  Loader2,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const TIME_SLOTS = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
]

const PET_TYPES = ["Dog", "Cat", "Bird", "Rabbit", "Fish", "Hamster", "Other"]
const SERVICES = [
  "General Checkup",
  "Vaccination",
  "Dental Care",
  "Surgery",
  "Grooming",
  "Emergency Care",
  "Lab Tests",
  "Deworming",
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

function formatDisplayDate(d: Date): string {
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
}

interface BookingModalProps {
  date: string
  time: string
  onClose: () => void
  onSuccess: () => void
}

function BookingModal({ date, time, onClose, onSuccess }: BookingModalProps) {
  const [ownerName, setOwnerName] = useState("")
  const [phone, setPhone] = useState("")
  const [petName, setPetName] = useState("")
  const [petType, setPetType] = useState("Dog")
  const [service, setService] = useState("General Checkup")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.length !== 10 || !/^\d{10}$/.test(phone)) {
      toast.error("Please enter a valid 10-digit mobile number")
      return
    }

    setLoading(true)
    const supabase = createClient()

    // Check if user already has an active appointment
    const { data: existing } = await supabase
      .from("appointments")
      .select("id")
      .eq("phone", phone)
      .in("status", ["pending", "approved"])

    if (existing && existing.length > 0) {
      toast.error("You already have an active appointment. Please complete or cancel it before booking another.")
      setLoading(false)
      return
    }

    const { error } = await supabase.from("appointments").insert({
      owner_name: ownerName,
      phone,
      pet_name: petName,
      pet_type: petType,
      service,
      appointment_date: date,
      appointment_time: time,
      status: "pending",
    })

    if (error) {
      toast.error("Failed to book appointment. Please try again.")
    } else {
      toast.success("Appointment booked successfully! Awaiting confirmation.")
      onSuccess()
    }
    setLoading(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-accent"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-foreground">Book Appointment</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {time}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground">
              <User className="h-4 w-4 text-primary" />
              Pet Owner Name
            </label>
            <input
              type="text"
              required
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground">
              <Phone className="h-4 w-4 text-primary" />
              Mobile Number
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={phone}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "")
                setPhone(v)
              }}
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
              placeholder="10-digit mobile number"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground">
                <PawPrint className="h-4 w-4 text-primary" />
                Pet Name
              </label>
              <input
                type="text"
                required
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                placeholder="Pet name"
              />
            </div>
            <div>
              <label className="mb-1.5 text-sm font-medium text-foreground">Pet Type</label>
              <select
                value={petType}
                onChange={(e) => setPetType(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
              >
                {PET_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1.5 text-sm font-medium text-foreground">Service Required</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Check className="h-4 w-4" />
            )}
            {loading ? "Booking..." : "Confirm Appointment"}
          </button>
        </form>
      </div>
    </div>
  )
}

export function BookingCalendar() {
  const [days] = useState(getNext5Days)
  const [selectedDay, setSelectedDay] = useState(0)
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [blocks, setBlocks] = useState<{ block_type: string; block_date: string; time_slot: string | null }[]>([])
  const [modal, setModal] = useState<{ date: string; time: string } | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    const supabase = createClient()
    const dateStrings = days.map(formatDate)

    const { data: appts } = await supabase
      .from("appointments")
      .select("appointment_date, appointment_time")
      .in("appointment_date", dateStrings)
      .in("status", ["pending", "approved"])

    const { data: blockData } = await supabase
      .from("admin_blocks")
      .select("block_type, block_date, time_slot")
      .in("block_date", dateStrings)

    const c: Record<string, number> = {}
    appts?.forEach((a) => {
      const key = `${a.appointment_date}_${a.appointment_time}`
      c[key] = (c[key] || 0) + 1
    })
    setCounts(c)
    setBlocks(blockData || [])
    setLoading(false)
  }, [days])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const currentDate = formatDate(days[selectedDay])

  const isBlocked = (date: string, time: string) => {
    return blocks.some(
      (b) =>
        (b.block_type === "day" && b.block_date === date) ||
        (b.block_type === "slot" && b.block_date === date && b.time_slot === time)
    )
  }

  const getSlotStatus = (date: string, time: string) => {
    if (isBlocked(date, time)) return "blocked"
    const count = counts[`${date}_${time}`] || 0
    if (count >= 2) return "full"
    return "available"
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div>
      {/* Day tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {days.map((day, i) => (
          <button
            key={i}
            onClick={() => setSelectedDay(i)}
            className={cn(
              "flex min-w-[100px] flex-col items-center rounded-xl px-4 py-3 text-sm font-medium transition-all",
              i === selectedDay
                ? "bg-primary text-primary-foreground shadow-md"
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
          </button>
        ))}
      </div>

      {/* Date header */}
      <div className="mb-4 flex items-center gap-2">
        <Calendar className="h-5 w-5 text-primary" />
        <h3 className="text-base font-semibold text-foreground">
          {formatDisplayDate(days[selectedDay])}
        </h3>
        {blocks.some((b) => b.block_type === "day" && b.block_date === currentDate) && (
          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            Day Blocked
          </span>
        )}
      </div>

      {/* Time slots grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {TIME_SLOTS.map((time) => {
          const status = getSlotStatus(currentDate, time)
          const count = counts[`${currentDate}_${time}`] || 0
          return (
            <button
              key={time}
              disabled={status !== "available"}
              onClick={() => setModal({ date: currentDate, time })}
              className={cn(
                "group flex flex-col items-center gap-1.5 rounded-xl border-2 px-4 py-4 text-sm font-medium transition-all",
                status === "available" &&
                  "border-primary/20 bg-primary/5 text-foreground hover:border-primary hover:bg-primary/10 hover:shadow-md",
                status === "full" &&
                  "cursor-not-allowed border-border bg-muted text-muted-foreground opacity-60",
                status === "blocked" &&
                  "cursor-not-allowed border-border bg-muted text-muted-foreground opacity-40"
              )}
            >
              <Clock className={cn(
                "h-5 w-5",
                status === "available" ? "text-primary" : "text-muted-foreground"
              )} />
              <span className="text-base font-semibold">{time}</span>
              <span className={cn(
                "text-xs",
                status === "available" ? "text-primary" : "text-muted-foreground"
              )}>
                {status === "blocked"
                  ? "Blocked"
                  : status === "full"
                  ? "Fully Booked"
                  : `${2 - count} slots left`}
              </span>
            </button>
          )
        })}
      </div>

      {modal && (
        <BookingModal
          date={modal.date}
          time={modal.time}
          onClose={() => setModal(null)}
          onSuccess={() => {
            setModal(null)
            fetchData()
          }}
        />
      )}
    </div>
  )
}
