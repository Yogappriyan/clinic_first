import { Heart, Phone, MapPin, Clock } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Heart className="h-4 w-4 text-primary-foreground" fill="currentColor" />
              </div>
              <span className="text-base font-bold text-foreground">PawCare Veterinary Clinic</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Providing compassionate, expert veterinary care for your beloved pets. Your trust is our greatest reward.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Contact</h3>
            <ul className="mt-3 flex flex-col gap-2.5">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                123 Pet Street, Chennai
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Hours</h3>
            <ul className="mt-3 flex flex-col gap-2.5">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                Mon - Sun: 9:00 AM - 9:00 PM
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          PawCare Veterinary Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
