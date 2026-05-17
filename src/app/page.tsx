"use client"

import { LANGUAGES } from "@/lib/languages"
import { LanguageCard } from "@/components/LanguageCard"
import { Button } from "@/components/ui/button"
import { SidebarNav } from "@/components/SidebarNav"
import { 
  Rocket, 
  Users, 
  BarChart3, 
  Layers,
  ArrowRight
} from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row h-screen bg-background overflow-hidden">
      <SidebarNav />
      
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 py-8 md:px-12 md:py-12">
          {/* Hero Section */}
          <header className="relative mb-12 md:mb-16">
            <div className="max-w-2xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] md:text-xs font-bold uppercase tracking-wider mb-4">
                <Rocket className="w-3 h-3" />
                Start Your Coding Journey
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold mb-4 md:mb-6 leading-tight text-foreground">
                Master Code, <br className="hidden md:block"/>
                <span className="text-primary italic">One Quest</span> at a Time.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
                Choose your path from Java to Python and embark on a 1000-level deep-dive into programming with real developers worldwide.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <Button size="lg" className="rounded-full px-8 shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 w-full sm:w-auto">
                  Join the Quest
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-8 bg-secondary/50 w-full sm:w-auto">
                  Explore Pathways
                </Button>
              </div>
            </div>
          </header>

          {/* Stats Bar */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 md:mb-16">
            {[
              { 
                label: "Live Online", 
                value: "842", 
                icon: Users, 
                color: "text-green-500",
                isLive: true 
              },
              { label: "Active Questers", value: "12,400+", icon: Layers, color: "text-primary" },
              { label: "Success Rate", value: "84%", icon: BarChart3, color: "text-blue-500" },
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border p-4 md:p-6 rounded-3xl flex items-center gap-4 backdrop-blur-sm relative overflow-hidden shadow-lg">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-secondary flex items-center justify-center shadow-sm ${stat.color} shrink-0`}>
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <div className="text-xl md:text-2xl font-headline font-bold text-foreground">{stat.value}</div>
                    {stat.isLive && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </section>

          {/* Language Selection */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="text-center sm:text-left">
                <h2 className="text-2xl md:text-3xl font-headline font-bold mb-1 text-foreground">Select Your Pathway</h2>
                <p className="text-sm md:text-base text-muted-foreground">Choose a language and begin your 1000-level journey from Level 1.</p>
              </div>
              <Button variant="ghost" className="gap-2 group self-center sm:self-auto text-foreground">
                View All Pathways
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {LANGUAGES.map((lang) => (
                <LanguageCard 
                  key={lang.id} 
                  language={lang} 
                  progress={0} 
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}