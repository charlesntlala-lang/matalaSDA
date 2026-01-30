"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle
} from "lucide-react"

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary px-4 py-20 md:py-28">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary-foreground/80">
                Get in Touch
              </p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl text-balance">
                Contact Us
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                Have questions? Want to visit? We would love to hear from you. 
                Reach out to us and we&apos;ll respond as soon as we can.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="grid gap-8 lg:grid-cols-3">
              <Card className="border-border">
                <CardContent className="flex flex-col items-center p-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Visit Us</h3>
                  <p className="mt-2 text-muted-foreground">
                    Matala Area<br />
                    Maseru, Lesotho
                  </p>
                  <Link 
                    href="/services" 
                    className="mt-4 text-sm font-medium text-primary hover:underline"
                  >
                    Get Directions
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="flex flex-col items-center p-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Call Us</h3>
                  <a 
                    href="tel:+26622123456" 
                    className="mt-2 text-muted-foreground hover:text-foreground"
                  >
                    +266 22 123 456
                  </a>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Available during office hours
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="flex flex-col items-center p-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Email Us</h3>
                  <a 
                    href="mailto:info@matalasda.org" 
                    className="mt-2 text-muted-foreground hover:text-foreground"
                  >
                    info@matalasda.org
                  </a>
                  <p className="mt-4 text-sm text-muted-foreground">
                    We respond within 24-48 hours
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form & Office Hours */}
        <section className="bg-muted px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Form */}
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground text-balance">
                  Send Us a Message
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Fill out the form below and we&apos;ll get back to you as soon as possible.
                </p>

                {isSubmitted ? (
                  <Card className="mt-8 border-primary/20 bg-primary/5">
                    <CardContent className="flex flex-col items-center p-8 text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <CheckCircle className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">
                        Thank You!
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        Your message has been received. We&apos;ll get back to you soon.
                      </p>
                      <Button 
                        className="mt-6 bg-transparent" 
                        variant="outline"
                        onClick={() => setIsSubmitted(false)}
                      >
                        Send Another Message
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input 
                          id="firstName" 
                          name="firstName"
                          placeholder="John" 
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input 
                          id="lastName" 
                          name="lastName"
                          placeholder="Doe" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        name="email"
                        type="email" 
                        placeholder="john@example.com" 
                        required 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number (Optional)</Label>
                      <Input 
                        id="phone" 
                        name="phone"
                        type="tel" 
                        placeholder="+266 12 345 678" 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input 
                        id="subject" 
                        name="subject"
                        placeholder="How can we help?" 
                        required 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        name="message"
                        placeholder="Write your message here..." 
                        rows={5}
                        required 
                      />
                    </div>

                    <Button type="submit" size="lg" disabled={isLoading}>
                      {isLoading ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>

              {/* Office Hours & Additional Info */}
              <div className="space-y-8">
                <Card className="border-border">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-foreground">
                          Church Office Hours
                        </h3>
                        <div className="mt-4 space-y-2 text-muted-foreground">
                          <p className="flex justify-between">
                            <span>Monday - Thursday</span>
                            <span>9:00 AM - 4:00 PM</span>
                          </p>
                          <p className="flex justify-between">
                            <span>Friday</span>
                            <span>9:00 AM - 12:00 PM</span>
                          </p>
                          <p className="flex justify-between">
                            <span>Saturday (Sabbath)</span>
                            <span>Worship Services</span>
                          </p>
                          <p className="flex justify-between">
                            <span>Sunday</span>
                            <span>Closed</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-8">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      Prayer Requests
                    </h3>
                    <p className="mt-4 text-muted-foreground">
                      Do you have a prayer request? We believe in the power of prayer 
                      and would be honored to pray for you. Share your request through 
                      the contact form or speak with one of our pastors on Sabbath.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-8">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      Bible Studies
                    </h3>
                    <p className="mt-4 text-muted-foreground">
                      Interested in learning more about the Bible? We offer free Bible 
                      studies that you can do at your own pace. Contact us to get started 
                      or join one of our Sabbath School classes.
                    </p>
                    <Link 
                      href="/beliefs" 
                      className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
                    >
                      Learn About Our Beliefs
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                Find Us on the Map
              </h2>
              <p className="mt-4 text-muted-foreground">
                We&apos;re located in the Matala area of Maseru. Click on the map 
                for directions.
              </p>
            </div>

            <div className="mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3476.789!2d27.4833!3d-29.3167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDE5JzAwLjEiUyAyN8KwMjknMDAuMCJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Matala SDA Church Location"
                className="h-full w-full"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
