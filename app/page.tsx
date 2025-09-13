"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Users, Zap, Target, TrendingUp } from "lucide-react"

export default function AnnouncementPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-card to-background py-20 px-4">
        <div className="absolute inset-0 bg-[url('/abstract-tech-pattern.png')] opacity-5"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          {/* Company Logos */}
          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="flex items-center gap-3">
              <img src="/saarkLogo.png" alt="" className="w-32"/>
            </div>
            <div className="text-4xl text-primary">+</div>
            <div className="flex items-center gap-3">
              <img src="/bakingAITransparent.png" alt="" className="w-32"/>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">A New Chapter Begins</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto text-pretty">
            Saark Tech Consultancy is now officially part of the BakingAI family, unlocking unprecedented potential in
            AI-powered financial technology.
          </p>

          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
            onClick={() => window.open("https://www.bakingai.com/", "_blank")}
          >
            Explore Our Future Together
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl leading-relaxed text-foreground mb-8">
              Big news! If you've been following our journey, you know we're always looking for ways to push the
              envelope for our clients. That's why we're absolutely thrilled to announce that Saark Tech Consultancy is
              now officially part of the BakingAI family.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground mb-8">
              This isn't just a merger; it's the start of something much bigger. For us, it's a game-changing milestone.
              We've always prided ourselves on our deep tech consultancy roots, and BakingAI brings their revolutionary,
              AI-powered genius to the table. By combining forces, we're unlocking a whole new level of potential. Think
              of it as pairing sharp, strategic insight with the raw power of intelligent technology.
            </p>
          </div>
        </div>
      </section>

      {/* What This Means Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-4">What This Means for You</h2>
          <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            In short, a lot. You can now expect enhanced capabilities and smarter solutions.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-background">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">A Broader Toolbox</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get ready to leverage BakingAI's cutting-edge artificial intelligence, machine learning, and data
                  analytics tools, seamlessly integrated with the hands-on consultancy you've come to trust from us.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-background">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Smarter, Deeper Solutions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We're moving beyond standard advice. Now, we can build more robust, data-driven strategies that tackle
                  your most complex business challenges head-on, turning insights into actionable results.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-background">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Innovation at Speed</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The future of finance is being built now, and together, we're in a powerful position to help you build
                  it smarter, safer, and more efficiently.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Users className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-6">Our Core Mission Remains Unchanged</h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            While our name might be evolving, our core mission hasn't changed an inch. We're still the same team,
            passionately committed to your success. This new chapter simply means we're equipped with a far more
            powerful arsenal to help you navigate the exciting evolution of technology and finance.
          </p>
          <p className="text-lg text-foreground font-medium">
            We can't wait to show you what we can achieve together. Here's to building a smarter future.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">Ready to Experience the Future?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Discover how our enhanced capabilities can transform your business with AI-powered solutions.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-background text-foreground hover:bg-background/90 px-8 py-4 text-lg"
            onClick={() => window.open("https://www.bakingai.com/", "_blank")}
          >
            Visit BakingAI
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground mb-4">The Team at Saark Tech (now part of BakingAI!)</p>
          <div className="flex items-center justify-center gap-8">
            <div className="flex items-center gap-2">
              <img src="/saarkLogo.png" alt="" className="w-32"/>
            </div>
            <div className="flex items-center gap-2">
              <img src="/bakingAITransparent.png" alt="" className="w-32"/>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
