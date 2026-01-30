import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  BookOpen, 
  Heart, 
  Clock, 
  Users, 
  Sparkles, 
  Crown,
  Cross,
  HandHeart,
  ArrowRight
} from "lucide-react"

export const metadata: Metadata = {
  title: "Our Beliefs | Matala SDA Church",
  description: "Discover the core beliefs of Matala Seventh-day Adventist Church. Bible-centered, Christ-focused faith in Maseru, Lesotho.",
}

const beliefs = [
  {
    icon: BookOpen,
    title: "The Holy Scriptures",
    description: "We believe the Bible is the inspired, infallible Word of God and the sole authority for our faith and practice. Through Scripture, God reveals His will for our lives."
  },
  {
    icon: Sparkles,
    title: "The Trinity",
    description: "We believe in one God: Father, Son, and Holy Spirit—a unity of three co-eternal Persons. God is infinite, all-powerful, all-knowing, and ever-present."
  },
  {
    icon: Crown,
    title: "Jesus Christ",
    description: "We believe Jesus Christ is truly God and truly man. He lived a sinless life, died for our sins, rose from the grave, and will return to take His people home."
  },
  {
    icon: Heart,
    title: "Salvation by Grace",
    description: "We believe salvation is a gift of God's grace through faith in Jesus Christ. We cannot earn our way to heaven; it is freely given to all who believe."
  },
  {
    icon: Clock,
    title: "The Sabbath",
    description: "We observe the seventh-day Sabbath (Saturday) from sunset Friday to sunset Saturday as a day of rest, worship, and fellowship with God and one another."
  },
  {
    icon: Cross,
    title: "The Second Coming",
    description: "We believe in the literal, personal, visible return of Jesus Christ. This blessed hope is the culmination of the gospel and the great expectation of the church."
  },
  {
    icon: HandHeart,
    title: "Wholistic Living",
    description: "We believe our bodies are temples of the Holy Spirit. We promote healthy living through proper diet, exercise, rest, and abstinence from harmful substances."
  },
  {
    icon: Users,
    title: "The Church",
    description: "We believe the church is a community of believers who confess Jesus Christ as Lord and Savior. Together we worship, fellowship, and share the gospel with the world."
  }
]

export default function BeliefsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary px-4 py-20 md:py-28">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary-foreground/80">
                Our Beliefs
              </p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl text-balance">
                What We Believe
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                Our beliefs are rooted in the Holy Scriptures and centered on the life, 
                death, resurrection, and soon return of Jesus Christ.
              </p>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-4 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              As Seventh-day Adventists, we accept the Bible as our only creed and hold 
              certain fundamental beliefs to be the teaching of the Holy Scriptures. 
              These beliefs constitute our understanding and expression of the gospel.
            </p>
          </div>
        </section>

        {/* Beliefs Grid */}
        <section className="bg-muted px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {beliefs.map((belief) => (
                <Card key={belief.title} className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <belief.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-foreground">
                          {belief.title}
                        </h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">
                          {belief.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* The Sabbath Feature */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
                  A Special Day
                </p>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                  The Seventh-day Sabbath
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                  The Sabbath is a distinctive belief of Seventh-day Adventists. We observe 
                  Saturday as the biblical day of rest, following the example set by God 
                  at creation and upheld throughout Scripture.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  From sunset Friday to sunset Saturday, we set aside time for worship, 
                  rest, and fellowship. It is a blessing—a gift from God—meant to refresh 
                  our bodies and spirits and deepen our relationship with Him.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  The Sabbath reminds us that God is our Creator and Redeemer, and it 
                  points forward to the eternal rest we will enjoy with Him.
                </p>
                <div className="mt-8">
                  <Button asChild>
                    <Link href="/services">
                      Join Us for Sabbath Worship
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square overflow-hidden rounded-2xl bg-card">
                  <div className="flex h-full w-full items-center justify-center">
                    <Clock className="h-32 w-32 text-primary/20" />
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-xl bg-primary p-6 shadow-lg">
                  <p className="font-serif text-sm font-medium text-primary-foreground/80">Genesis 2:2-3</p>
                  <p className="mt-1 text-sm italic text-primary-foreground">
                    &quot;God blessed the seventh day and made it holy.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Learn More */}
        <section className="bg-muted px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                Want to Learn More?
              </h2>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                The Seventh-day Adventist Church has 28 fundamental beliefs that outline 
                our understanding of Scripture. We would be happy to study the Bible with 
                you and explore these truths together.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild>
                  <Link href="/contact">
                    Request Bible Studies
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <a 
                    href="https://www.adventist.org/beliefs/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    View All 28 Beliefs
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="rounded-2xl bg-primary px-8 py-16 text-center md:px-16">
              <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl text-balance">
                Experience These Truths in Community
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90 text-pretty">
                Beliefs come alive when shared in fellowship. Join us for worship 
                and discover the joy of walking with Christ together.
              </p>
              <div className="mt-8">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/services">
                    Plan Your Visit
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
