"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Clock,
  MapPin,
  Heart,
  BookOpen,
  Users,
  Phone,
  Mail,
  Menu,
  X,
  ChevronDown,
  Cross,
  Sun,
  Globe,
  Sparkles,
  Shield,
  Calendar,
  MessageCircle,
  Facebook
} from "lucide-react"

// Beliefs data
const beliefs = [
  {
    icon: BookOpen,
    title: "The Holy Scriptures",
    description: "The Bible is the inspired Word of God, the authoritative revealer of doctrines, and the trustworthy record of God's acts in history."
  },
  {
    icon: Users,
    title: "The Trinity",
    description: "There is one God: Father, Son, and Holy Spirit, a unity of three co-eternal Persons working together for our salvation."
  },
  {
    icon: Cross,
    title: "Jesus Christ",
    description: "God the eternal Son became incarnate in Jesus Christ. Through Him all things were created, and through His sacrifice we are saved."
  },
  {
    icon: Heart,
    title: "Salvation by Grace",
    description: "Through Christ we are justified, adopted as God's children, and delivered from the dominion of sin through faith in His grace."
  },
  {
    icon: Calendar,
    title: "The Sabbath",
    description: "The seventh day of the week (Saturday) is the biblical Sabbath, a day of rest, worship, and ministry, celebrating God's creative work."
  },
  {
    icon: Sun,
    title: "Second Coming",
    description: "Christ's return is imminent. This blessed hope is the climax of the gospel, when the righteous will be glorified."
  },
  {
    icon: Sparkles,
    title: "Wholistic Living",
    description: "We honor God by caring for our bodies, minds, and spirits through healthy living, balanced lifestyle, and stewardship."
  },
  {
    icon: Globe,
    title: "The Church",
    description: "The church is a community of believers called out of the world to worship, fellowship, study Scripture, and serve humanity."
  }
]

// Navigation items for smooth scroll
const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "beliefs", label: "Beliefs" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
]

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDialog, setActiveDialog] = useState<string | null>(null)
  const [selectedBelief, setSelectedBelief] = useState<typeof beliefs[0] | null>(null)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setActiveDialog(null)
      setFormSubmitted(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">

      {/* Floating Navigation */}
      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 rounded-full bg-card/95 px-2 py-2 shadow-xl border border-border backdrop-blur">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden">
          <Button
            size="lg"
            className="rounded-full shadow-xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 bottom-20 z-50 md:hidden animate-scale-in">
          <div className="rounded-2xl bg-card/95 p-4 shadow-xl border border-border backdrop-blur">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-foreground transition-all hover:bg-primary hover:text-primary-foreground"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Persistent Sticky Logo Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 hidden lg:block">
        <div className="mx-auto max-w-7xl creation-grid h-full px-8">
          <div className="creation-grid-content" />
          <div className="sabbath-column relative h-full">
            <div className="absolute-logo-container">
              <img
                src="/images/LOGO-removebg-preview.png"
                alt="Matala SDA Logo"
                className="w-full max-w-[140px] object-contain animate-fade-in rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative creation-grid min-h-screen overflow-hidden">
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply z-10" />
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 hover:scale-105"
            style={{ backgroundImage: 'url("/images/church-community.jpg")' }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)] z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.05),transparent_50%)] z-10" />

          <div className="relative creation-grid-content flex flex-col items-center justify-center p-4 text-center animate-fade-in z-20">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-sm font-medium text-primary-foreground/90">
              <MapPin className="h-4 w-4" />
              Maseru, Lesotho
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl lg:text-7xl text-balance">
              Matala Seventh-day Adventist Church
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl text-pretty">
              A welcoming community of faith where hearts are transformed,
              lives are changed, and hope is renewed every Sabbath.
            </p>

            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto shadow-lg"
                onClick={() => scrollToSection("services")}
              >
                <Clock className="mr-2 h-5 w-5" />
                Service Times
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => setActiveDialog("visit")}
              >
                Plan Your Visit
              </Button>
            </div>

            <div className="mt-12 animate-bounce">
              <button
                onClick={() => scrollToSection("about")}
                className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                aria-label="Scroll down"
              >
                <ChevronDown className="h-8 w-8" />
              </button>
            </div>
          </div>

          <div className="sabbath-column" />
        </section>

        {/* Service Times Quick Bar */}
        <section className="creation-grid bg-card border-y border-border">
          <div className="creation-grid-content mx-auto max-w-7xl px-4 py-6 lg:px-8">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-4 p-2">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Sabbath School</p>
                  <p className="text-sm text-muted-foreground">Saturday, 9:00 AM</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-2">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Divine Service</p>
                  <p className="text-sm text-muted-foreground">Saturday, 11:00 AM</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-2">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-sm text-muted-foreground">Matala, Maseru, Lesotho</p>
                </div>
              </div>
            </div>
          </div>
          <div className="sabbath-column" />
        </section>

        {/* About Section */}
        <section id="about" className="creation-grid px-4 py-24 md:py-32">
          <div className="creation-grid-content max-w-7xl lg:px-8">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div className="animate-slide-up">
                <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                  Who We Are
                </p>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                  A Community Built on Faith, Hope & Love
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                  Matala Seventh-day Adventist Church is a vibrant community of believers
                  dedicated to sharing the transforming love of Jesus Christ. We are part of
                  the worldwide Seventh-day Adventist Church family, committed to Scripture
                  and the hope of Christ&apos;s return.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  Whether you&apos;re seeking answers, looking for a church family, or simply
                  curious about our faith, you are welcome here. We believe in the power
                  of community and the promise of eternal life.
                </p>

                <div className="mt-10 grid grid-cols-2 gap-6">
                  <div className="rounded-xl bg-muted p-6">
                    <p className="font-serif text-4xl font-bold text-primary">25+</p>
                    <p className="mt-1 text-sm text-muted-foreground">Years of Ministry</p>
                  </div>
                  <div className="rounded-xl bg-muted p-6">
                    <p className="font-serif text-4xl font-bold text-primary">22M+</p>
                    <p className="mt-1 text-sm text-muted-foreground">Global Members</p>
                  </div>
                </div>

                <Button className="mt-8" onClick={() => setActiveDialog("about")}>
                  Learn More About Us
                </Button>
              </div>

              <div className="relative">
                <div className="aspect-square overflow-hidden rounded-3xl border border-border">
                  <img
                    src="/images/youth-outdoor-1.jpg"
                    alt="Matala SDA Youth"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 rounded-2xl bg-card p-6 shadow-2xl border border-border">
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <p className="font-serif text-lg font-semibold text-foreground">Faith Centered</p>
                  <p className="text-sm text-muted-foreground">Bible-based teaching</p>
                </div>
              </div>
            </div>
          </div>
          <div className="sabbath-column" />
        </section>

        {/* Beliefs Section */}
        <section id="beliefs" className="creation-grid bg-muted px-4 py-24 md:py-32">
          <div className="creation-grid-content max-w-7xl lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                What We Believe
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                Grounded in Scripture, Centered on Christ
              </h2>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                Our beliefs are rooted in the Holy Bible and focused on the life, death,
                and resurrection of Jesus Christ. Click any belief to learn more.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {beliefs.map((belief, index) => (
                <Card
                  key={index}
                  className="group cursor-pointer border-border bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  onClick={() => {
                    setSelectedBelief(belief)
                    setActiveDialog("belief")
                  }}
                >
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                      <belief.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{belief.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {belief.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div className="sabbath-column" />
        </section>

        {/* Services Section */}
        <section id="services" className="creation-grid px-4 py-24 md:py-32">
          <div className="creation-grid-content max-w-7xl lg:px-8">
            <div className="grid gap-16 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                  Join Us
                </p>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                  Service Times & Location
                </h2>
                <p className="mt-6 text-lg text-muted-foreground text-pretty">
                  We gather every Sabbath (Saturday) to worship, study Scripture, and
                  fellowship together. First-time visitors are always welcome!
                </p>

                <div className="mt-10 space-y-4">
                  <Card className="border-border">
                    <CardContent className="flex flex-col sm:flex-row items-center gap-6 p-6">
                      <div className="flex h-32 w-full sm:w-48 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border">
                        <img src="/images/sabbath-school.jpg" alt="Sabbath School" className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-foreground">Sabbath School</h3>
                        <p className="text-muted-foreground">Saturday, 9:00 AM - 10:30 AM</p>
                        <p className="mt-1 text-sm text-muted-foreground">Bible study classes for all ages</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border-border">
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                        <Heart className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-foreground">Divine Service</h3>
                        <p className="text-muted-foreground">Saturday, 11:00 AM - 12:30 PM</p>
                        <p className="mt-1 text-sm text-muted-foreground">Worship, praise, and the Word</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border-border">
                    <CardContent className="flex flex-col sm:flex-row items-center gap-6 p-6">
                      <div className="flex h-32 w-full sm:w-48 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border">
                        <img src="/images/youth-choir.jpg" alt="Youth Choir" className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-foreground">Youth Programs</h3>
                        <p className="text-muted-foreground">Saturday Afternoon</p>
                        <p className="mt-1 text-sm text-muted-foreground">Activities for young people</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex-1 overflow-hidden rounded-3xl border border-border">
                  <iframe
                    src="https://maps.google.com/maps?q=Matala%20Seventh-day%20Adventist%20Church%20Maseru%20Lesotho&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: "300px" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Church Location"
                  />
                </div>
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 shrink-0 text-primary" />
                      <div>
                        <h3 className="font-semibold text-foreground">Church Address</h3>
                        <p className="mt-1 text-muted-foreground">
                          Matala, Maseru<br />
                          Lesotho, Southern Africa
                        </p>
                        <Button
                          variant="outline"
                          className="mt-4 bg-transparent"
                          onClick={() => window.open("https://maps.app.goo.gl/PqnJDS7gyYi4DRAL7", "_blank")}
                        >
                          Get Directions
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
          <div className="sabbath-column" />
        </section>

        {/* Contact Section */}
        <section id="contact" className="creation-grid bg-primary px-4 py-24 md:py-32">
          <div className="creation-grid-content max-w-7xl lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground/80">
                Get In Touch
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground md:text-5xl text-balance">
                We Would Love to Hear From You
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/85 text-pretty">
                Have questions? Need prayer? Want to learn more?
                Reach out to us - we&apos;re here to help.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <Card className="border-none bg-primary-foreground/10 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/20">
                    <Phone className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-primary-foreground">Call Us</h3>
                  <a href="tel:+26658972926" className="mt-2 block text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                    +266 58972926
                  </a>
                </CardContent>
              </Card>
              <Card className="border-none bg-primary-foreground/10 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/20">
                    <Mail className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-primary-foreground">Email Us</h3>
                  <a href="mailto:info@matalasda.org" className="mt-2 block text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                    info@matalasda.org
                  </a>
                </CardContent>
              </Card>
              <Card className="border-none bg-primary-foreground/10 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/20">
                    <MessageCircle className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-primary-foreground">Message Us</h3>
                  <button
                    onClick={() => setActiveDialog("contact")}
                    className="mt-2 block text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  >
                    Send a Message
                  </button>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <Button
                size="lg"
                variant="secondary"
                className="shadow-lg"
                onClick={() => setActiveDialog("contact")}
              >
                Contact Us Today
              </Button>
            </div>
          </div>
          <div className="sabbath-column" />
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="creation-grid bg-muted/50 px-4 py-24 md:py-32">
          <div className="creation-grid-content max-w-7xl lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                Church Life
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                Our Community in Action
              </h2>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                A glimpse into the life and ministry of Matala Seventh-day Adventist Church.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="group overflow-hidden rounded-3xl border border-border bg-card">
                <img src="/images/church-community.jpg" alt="Church Community" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="group overflow-hidden rounded-3xl border border-border bg-card">
                <img src="/images/sabbath-school.jpg" alt="Sabbath School" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="group overflow-hidden rounded-3xl border border-border bg-card">
                <img src="/images/youth-choir.jpg" alt="Youth Choir" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="group overflow-hidden rounded-3xl border border-border bg-card">
                <img src="/images/youth-outdoor-1.jpg" alt="Youth Outdoor 1" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="group overflow-hidden rounded-3xl border border-border bg-card">
                <img src="/images/youth-outdoor-2.jpg" alt="Youth Outdoor 2" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            </div>
          </div>
          <div className="sabbath-column" />
        </section>

        <footer className="creation-grid border-t border-border bg-card px-4 py-12">
          <div className="creation-grid-content max-w-7xl lg:px-8">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary md:hidden">
                  <span className="text-lg font-bold text-primary-foreground">M</span>
                </div>
                <div>
                  <p className="font-serif font-semibold text-foreground">Matala SDA Church</p>
                  <p className="text-sm text-muted-foreground">Part of the Seventh-day Adventist Church worldwide</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://web.facebook.com/MatalaSDA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <p className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} Matala Seventh-day Adventist Church. All rights reserved.
              </p>
            </div>
          </div>
          <div className="sabbath-column" />
        </footer>
      </main>

      {/* Dialogs / Modals */}

      {/* About Dialog */}
      <Dialog open={activeDialog === "about"} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">About Matala SDA Church</DialogTitle>
            <DialogDescription>
              Learn more about our church community and mission.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To share the everlasting gospel of Jesus Christ with our community in Maseru,
                Lesotho, and beyond. We are committed to making disciples, nurturing believers,
                and preparing a people for Christ&apos;s soon return.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be a vibrant, Spirit-filled community where every member is equipped to
                witness for Christ and serve humanity with compassion and love.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Our History</h3>
              <p className="text-muted-foreground leading-relaxed">
                Matala Seventh-day Adventist Church was established over 25 years ago by
                a small group of faithful believers. Today, we have grown into a thriving
                congregation of over 200 members, continuing to impact our community for Christ.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Core Values</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span><strong>Scripture-Based:</strong> The Bible is our foundation for faith and practice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span><strong>Christ-Centered:</strong> Jesus is the heart of all we do</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span><strong>Community-Focused:</strong> We serve and support one another</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span><strong>Mission-Driven:</strong> We share God&apos;s love with the world</span>
                </li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Belief Detail Dialog */}
      <Dialog open={activeDialog === "belief" && selectedBelief !== null} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              {selectedBelief && selectedBelief.icon && <selectedBelief.icon className="h-8 w-8 text-primary" />}
            </div>
            <DialogTitle className="font-serif text-2xl">{selectedBelief?.title}</DialogTitle>
          </DialogHeader>
          <div className="pt-2">
            <p className="text-muted-foreground leading-relaxed">
              {selectedBelief?.description}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              This is one of the fundamental beliefs of the Seventh-day Adventist Church,
              shared by millions of believers around the world.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Visit Dialog */}
      <Dialog open={activeDialog === "visit"} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Plan Your Visit</DialogTitle>
            <DialogDescription>
              What to expect when you visit Matala SDA Church.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="rounded-xl bg-muted p-4">
              <h3 className="font-semibold text-foreground mb-2">What to Wear</h3>
              <p className="text-sm text-muted-foreground">
                Come as you are! We have no dress code. Most members dress modestly
                and comfortably.
              </p>
            </div>
            <div className="rounded-xl bg-muted p-4">
              <h3 className="font-semibold text-foreground mb-2">When to Arrive</h3>
              <p className="text-sm text-muted-foreground">
                Arrive 10-15 minutes early. Our greeters will welcome you and help
                you find a seat.
              </p>
            </div>
            <div className="rounded-xl bg-muted p-4">
              <h3 className="font-semibold text-foreground mb-2">For Children</h3>
              <p className="text-sm text-muted-foreground">
                We have Sabbath School classes for all ages. Children are also
                welcome in the main service.
              </p>
            </div>
            <div className="rounded-xl bg-muted p-4">
              <h3 className="font-semibold text-foreground mb-2">Fellowship Meal</h3>
              <p className="text-sm text-muted-foreground">
                Stay after service for our fellowship meal! It&apos;s a great way to
                meet the church family.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Directions Dialog */}
      <Dialog open={activeDialog === "directions"} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Getting Here</DialogTitle>
            <DialogDescription>
              Directions to Matala SDA Church in Maseru, Lesotho.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Address</p>
                <p className="text-muted-foreground">Matala, Maseru, Lesotho</p>
              </div>
            </div>
            <div className="rounded-xl bg-muted p-4">
              <h3 className="font-semibold text-foreground mb-2">From Maseru Central</h3>
              <p className="text-sm text-muted-foreground">
                Head south from the city center towards Matala. The church is located
                on the main road, easily visible from the street. Look for the church
                sign on your right.
              </p>
            </div>
            <div className="rounded-xl bg-muted p-4">
              <h3 className="font-semibold text-foreground mb-2">Parking</h3>
              <p className="text-sm text-muted-foreground">
                Free parking is available on the church grounds. Our parking team
                will assist you on Sabbath mornings.
              </p>
            </div>
            <Button
              className="w-full"
              onClick={() => window.open("https://www.google.com/maps/search/Matala+Maseru+Lesotho", "_blank")}
            >
              Open in Google Maps
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Form Dialog */}
      <Dialog open={activeDialog === "contact"} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Send Us a Message</DialogTitle>
            <DialogDescription>
              Fill out the form below and we&apos;ll get back to you soon.
            </DialogDescription>
          </DialogHeader>
          {formSubmitted ? (
            <div className="py-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">Thank You!</h3>
              <p className="mt-2 text-muted-foreground">
                We&apos;ve received your message and will respond soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4 pt-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (Optional)</Label>
                <Input id="phone" type="tel" placeholder="+266 XX XXX XXX" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="How can we help you?"
                  rows={4}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
