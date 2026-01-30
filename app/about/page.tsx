import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, BookOpen, Globe, ArrowRight, Target, Eye } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | Matala SDA Church",
  description: "Learn about Matala Seventh-day Adventist Church in Maseru, Lesotho. Discover our mission, values, and community.",
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary px-4 py-20 md:py-28">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary-foreground/80">
                About Us
              </p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl text-balance">
                Our Story & Mission
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                Matala Seventh-day Adventist Church has been serving the Maseru community 
                for over two decades, spreading hope and building faith.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="border-border">
                <CardContent className="p-8">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Target className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Our Mission</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    To proclaim the everlasting gospel to all people in the context of the 
                    three angels&apos; messages, leading them to accept Jesus as personal Savior 
                    and unite with His church, nurturing them in preparation for His soon return.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-8">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Eye className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Our Vision</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    To be a vibrant, Spirit-filled community that reflects God&apos;s love 
                    to the people of Maseru and beyond, transforming lives through worship, 
                    fellowship, discipleship, and compassionate service.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="bg-muted px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
                  Our Identity
                </p>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                  Seventh-day Adventist Church
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                  Matala SDA Church is part of the worldwide Seventh-day Adventist Church, 
                  a Protestant Christian denomination with over 21 million members in more 
                  than 200 countries. We are united by our belief in the Bible as the Word 
                  of God and our commitment to sharing the gospel.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  As Seventh-day Adventists, we observe the seventh-day Sabbath (Saturday) 
                  as a day of rest and worship, following the example set in Scripture. 
                  We believe in the soon return of Jesus Christ and seek to prepare 
                  ourselves and others for that glorious day.
                </p>
                <div className="mt-8">
                  <Button asChild>
                    <Link href="/beliefs">
                      Explore Our Beliefs
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-card">
                  <div className="flex h-full w-full items-center justify-center">
                    <Globe className="h-32 w-32 text-primary/20" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
                What Guides Us
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                Our Core Values
              </h2>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                These principles guide everything we do as a church community.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <BookOpen className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Scripture</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    The Bible is our ultimate authority for faith and practice.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Heart className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Love</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    We show Christ&apos;s love through compassion and service to others.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Community</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    We build meaningful relationships and support one another.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Globe className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    We are committed to sharing the gospel locally and globally.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* History */}
        <section className="bg-muted px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
                Our Journey
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                A Brief History
              </h2>
              <div className="mt-8 space-y-6 text-left">
                <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
                  Matala Seventh-day Adventist Church was established in the heart of Maseru, 
                  Lesotho, with a vision to bring the message of hope and salvation to the 
                  local community. What began as a small group of dedicated believers has 
                  grown into a vibrant congregation.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
                  Over the years, our church has been blessed to witness countless lives 
                  transformed by the gospel. We have grown not only in numbers but also 
                  in our commitment to serving our community through various outreach 
                  programs, health initiatives, and educational ministries.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
                  Today, Matala SDA Church continues to be a beacon of hope in Maseru, 
                  welcoming all who seek to know God and experience the transforming power 
                  of His love.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="rounded-2xl bg-primary px-8 py-16 text-center md:px-16">
              <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl text-balance">
                Join Our Church Family
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90 text-pretty">
                We would love to welcome you to Matala SDA Church. Come and experience 
                the warmth of our community and discover what God has in store for you.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/services">
                    Plan Your Visit
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <Link href="/contact">
                    Contact Us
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
