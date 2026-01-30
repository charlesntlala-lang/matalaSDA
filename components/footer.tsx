import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Church Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <span className="text-lg font-bold text-primary-foreground">M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold leading-tight text-foreground">Matala SDA</span>
                <span className="text-xs text-muted-foreground">Church</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              A welcoming community of faith in Maseru, Lesotho, committed to sharing God&apos;s love and the hope of the Sabbath.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                About Us
              </Link>
              <Link href="/beliefs" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Our Beliefs
              </Link>
              <Link href="/services" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Service Times
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Service Times */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">Service Times</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Sabbath School</p>
                  <p className="text-sm text-muted-foreground">Saturday, 9:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Divine Service</p>
                  <p className="text-sm text-muted-foreground">Saturday, 11:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                <p className="text-sm text-muted-foreground">
                  Matala, Maseru<br />
                  Lesotho
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+26622123456" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  +266 22 123 456
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@matalasda.org" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  info@matalasda.org
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Matala Seventh-day Adventist Church. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Part of the Seventh-day Adventist Church worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
