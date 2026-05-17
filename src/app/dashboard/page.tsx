"use client"

import { LANGUAGES } from "@/lib/languages"
import { SidebarNav } from "@/components/SidebarNav"
import { Progress } from "@/components/ui/progress"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Trophy, Star, Target, Flame, Calendar, MapPin, ChevronRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  const userProgress = [
    { lang: 'python', completed: 0, total: 1000 },
    { lang: 'java', completed: 0, total: 1000 },
    { lang: 'csharp', completed: 0, total: 1000 },
  ]

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background overflow-hidden">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto bg-background pb-20 md:pb-0">
        <div className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 md:mb-12">
            <div>
              <h1 className="text-3xl md:text-4xl font-headline font-bold mb-1 md:mb-2 text-foreground">Welcome Back!</h1>
              <p className="text-sm md:text-base text-muted-foreground">Start your journey from Level 1.</p>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 md:pb-0">
              <div className="bg-card px-4 md:px-6 py-2 md:py-3 rounded-2xl shadow-sm border flex items-center gap-3 shrink-0">
                <Flame className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
                <div>
                  <div className="font-bold text-sm md:text-base">0 Days</div>
                  <div className="text-[8px] md:text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap">Streak</div>
                </div>
              </div>
              <div className="bg-card px-4 md:px-6 py-2 md:py-3 rounded-2xl shadow-sm border flex items-center gap-3 shrink-0">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </div>
                <div>
                  <div className="font-bold text-sm md:text-base">842</div>
                  <div className="text-[8px] md:text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap">Online Now</div>
                </div>
              </div>
              <Link href="/rankings" className="block shrink-0">
                <div className="bg-card px-4 md:px-6 py-2 md:py-3 rounded-2xl shadow-sm border flex items-center gap-3 hover:border-primary transition-colors">
                  <Star className="w-5 h-5 md:w-6 md:h-6 text-yellow-500" />
                  <div>
                    <div className="font-bold text-sm md:text-base">Newbie</div>
                    <div className="text-[8px] md:text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap">Ranking</div>
                  </div>
                </div>
              </Link>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Left Column: Active Quests */}
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <section>
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h2 className="text-xl md:text-2xl font-headline font-bold flex items-center gap-3">
                    <Target className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    Active Pathways
                  </h2>
                </div>

                <div className="space-y-4">
                  {userProgress.map((p) => {
                    const lang = LANGUAGES.find(l => l.id === p.lang)
                    if (!lang) return null
                    const progressPercent = (p.completed / p.total) * 100

                    return (
                      <Link key={p.lang} href={`/learn/${p.lang}/1`}>
                        <Card className="hover:shadow-md transition-shadow group overflow-hidden border-border bg-card">
                          <CardContent className="p-4 md:p-6">
                            <div className="flex items-center gap-4 md:gap-6">
                              <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl ${lang.color} text-white flex items-center justify-center shrink-0 shadow-lg`}>
                                <div className="text-xl md:text-2xl font-bold">{(lang.name[0])}</div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-1">
                                  <h3 className="text-lg md:text-xl font-headline font-bold truncate">{lang.name}</h3>
                                  <span className="text-[10px] md:text-sm font-medium text-muted-foreground whitespace-nowrap">Lvl 1/1000</span>
                                </div>
                                <Progress value={progressPercent} className="h-2 md:h-3 bg-secondary" />
                                <div className="flex justify-between items-center mt-3">
                                  <span className="text-[10px] text-muted-foreground hidden sm:inline italic">Ready to start</span>
                                  <Button size="sm" className="gap-2 rounded-full h-7 md:h-8 text-[10px] md:text-sm ml-auto sm:ml-0">
                                    Start Quest
                                    <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              </section>

              {/* Learning Insights */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-primary text-primary-foreground border-none shadow-xl shadow-primary/20 overflow-hidden relative">
                  <CardHeader className="p-4 md:p-6">
                    <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                      <Trophy className="w-5 h-5" />
                      Next Milestone
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                    <p className="mb-6 opacity-90 text-sm">Reach Level 10 in any language to unlock your first badge.</p>
                    <Button variant="secondary" className="w-full font-bold h-9 md:h-10 text-xs md:text-sm">View Badges</Button>
                  </CardContent>
                </Card>

                <Card className="bg-card">
                  <CardHeader className="p-4 md:p-6">
                    <CardTitle className="flex items-center gap-2 text-base md:text-lg text-foreground">
                      <Calendar className="w-5 h-5 text-accent" />
                      Weekly Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 md:p-6 pt-0 md:pt-0">
                    <div className="flex justify-between gap-1 overflow-x-auto pb-2">
                      {['M','T','W','T','F','S','S'].map((day, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                          <div className={cn(
                            "w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center text-[9px] md:text-[10px] font-bold bg-secondary text-muted-foreground"
                          )}>
                            {day}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>

            {/* Right Column: Recent Activity */}
            <div className="space-y-6 md:space-y-8">
              <section>
                <h2 className="text-lg md:text-xl font-headline font-bold mb-4 md:mb-6 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  Recent Activity
                </h2>
                <div className="space-y-3">
                   <div className="bg-card p-3 md:p-4 rounded-2xl border border-border text-center py-8">
                      <p className="text-xs text-muted-foreground italic">No recent activity yet. Start a quest to see your progress!</p>
                   </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}