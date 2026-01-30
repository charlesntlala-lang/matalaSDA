import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Clock, 
  MapPin, 
  Car, 
  Users,
  BookOpen,
  Heart,
  Music,
  Baby,
  ArrowRight,
  Phone
} from "lucide-react"

export const metadata: Metadata = {
  title: "Service Times & Location | Matala SDA Church",
  description: "Find service times and directions to Matala Seventh-day Adventist Church in Maseru, Lesotho. Join us for Sabbath worship.",
}

const services = [
  {
    icon: BookOpen,
    name: "Sabbath School",
    time: "9:00 AM - 10:30 AM",
    description: "Interactive Bible study for all ages. Classes available for children, youth, and adults."
  },
  {
    icon: Heart,
    name: "Divine Service",
    time: "11:00 AM - 12:30 PM",
    description: "Our main worship service featuring praise, prayer, and a message from God's Word."
  },
  {
    icon: Music,
    name: "Afternoon Programs",
    time: "2:00 PM - 4:00 PM",
    description: "Various programs including youth meetings, outreach activities, and fellowship."
  }
]

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary px-4 py-20 md:py-28">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary-foreground/80">
                Join Us
              </p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl text-balance">
                Service Times & Location
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                We gather every Saturday to worship God, study His Word, and fellowship 
                together. You are welcome to join us!
              </p>
            </div>
          </div>
        </section>

        {/* Service Times */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
                Every Saturday
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                Sabbath Worship Schedule
              </h2>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                Our Sabbath services provide something for everyone—from deep Bible study 
                to inspiring worship and meaningful fellowship.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <Card key={service.name} className="border-border">
                  <CardHeader className="pb-4">
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-serif text-xl">{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-3 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="font-medium text-foreground">{service.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="bg-muted px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
                  First-Time Visitors
                </p>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                  What to Expect
                </h2>
                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Warm Welcome</h3>
                      <p className="mt-1 text-muted-foreground">
                        Our greeters will welcome you and help you find your way. 
                        Don&apos;t hesitate to ask questions!
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Music className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Engaging Worship</h3>
                      <p className="mt-1 text-muted-foreground">
                        Our services include singing, prayer, Scripture reading, 
                        and a Bible-based sermon.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Baby className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Children&apos;s Programs</h3>
                      <p className="mt-1 text-muted-foreground">
                        Age-appropriate Sabbath School classes are available for 
                        children of all ages.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="border-border">
                <CardContent className="p-8">
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Planning Your Visit?
                  </h3>
                  <p className="mt-4 text-muted-foreground">
                    We recommend arriving about 10 minutes early to find parking 
                    and settle in. Dress is smart casual—come as you are!
                  </p>
                  <p className="mt-4 text-muted-foreground">
                    If you have any questions or need special accommodations, 
                    please don&apos;t hesitate to contact us beforehand.
                  </p>
                  <div className="mt-6">
                    <Button asChild>
                      <Link href="/contact">
                        Contact Us
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
                Find Us
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                Our Location
              </h2>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                Matala SDA Church is conveniently located in Maseru, Lesotho. 
                We look forward to seeing you!
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {/* Map */}
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:aspect-auto lg:h-full lg:min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3476.789!2d27.4833!3d-29.3167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDE5JzAwLjEiUyAyN8KwMjknMDAuMCJF!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "300px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Matala SDA Church Location"
                  className="h-full w-full"
                />
              </div>

              {/* Address & Directions */}
              <div className="space-y-6">
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-foreground">
                          Church Address
                        </h3>
                        <p className="mt-2 text-muted-foreground">
                          Matala Seventh-day Adventist Church<br />
                          Matala Area<br />
                          Maseru, Lesotho
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Car className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-foreground">
                          Getting Here
                        </h3>
                        <p className="mt-2 text-muted-foreground">
                          From Maseru city center, head towards the Matala area. 
                          The church is easily accessible by car or public transport. 
                          Parking is available on the church premises.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-foreground">
                          Need Directions?
                        </h3>
                        <p className="mt-2 text-muted-foreground">
                          If you need help finding us, give us a call and we&apos;ll 
                          be happy to assist you.
                        </p>
                        <a 
                          href="tel:+26622123456" 
                          className="mt-2 inline-block font-medium text-primary hover:underline"
                        >
                          +266 22 123 456
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-muted px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="rounded-2xl bg-primary px-8 py-16 text-center md:px-16">
              <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl text-balance">
                We Can&apos;t Wait to Meet You
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90 text-pretty">
                Whether you&apos;re a long-time believer or just curious about faith, 
                you are welcome at Matala SDA Church. Come and experience the warmth 
                of our community.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/contact">
                    Get in Touch
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <Link href="/about">
                    Learn More About Us
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
