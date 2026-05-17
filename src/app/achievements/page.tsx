
"use client"

import { SidebarNav } from "@/components/SidebarNav"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Trophy, Award, Star, Zap, Flame, Target, Lock, CheckCircle2 } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

const ACHIEVEMENTS = [
  {
    id: "first-step",
    title: "First Step",
    description: "Complete your first level in any language.",
    icon: Footprints,
    progress: 0,
    isUnlocked: false,
    rarity: "Common",
  },
  {
    id: "hot-streak",
    title: "On Fire",
    description: "Maintain a 7-day learning streak.",
    icon: Flame,
    progress: 0,
    isUnlocked: false,
    rarity: "Rare",
  },
  {
    id: "polyglot",
    title: "Polyglot",
    description: "Start 3 different language pathways.",
    icon: Globe,
    progress: 33,
    isUnlocked: false,
    rarity: "Epic",
  },
  {
    id: "bug-hunter",
    title: "Bug Hunter",
    description: "Run code 50 times without syntax errors.",
    icon: Target,
    progress: 0,
    isUnlocked: false,
    rarity: "Common",
  },
  {
    id: "top-rank",
    title: "Grandmaster Aspirant",
    description: "Reach the Grandmaster rank tier.",
    icon: Trophy,
    progress: 0,
    isUnlocked: false,
    rarity: "Legendary",
  },
]

// Fallback for Footprints icon as it might not be in all lucide versions
function Footprints({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M4 16v-2.38C4 11.5 5.83 11 8 11s4 .5 4 2.62V16" />
      <path d="M12 16v-2.38c0-2.12 1.83-2.62 4-2.62s4 .5 4 2.62V16" />
      <path d="M7 11c0-2.2 1.8-4 4-4s4 1.8 4 4" />
      <path d="M11 7c0-2.2 1.8-4 4-4s4 1.8 4 4" />
    </svg>
  )
}

function Globe({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

export default function AchievementsPage() {
  return (
    <div className="flex flex-col md:flex-row h-screen bg-background overflow-hidden">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto bg-background pb-20 md:pb-0">
        <div className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12">
          <header className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl font-headline font-bold mb-1 md:mb-2 text-foreground">Badges & Achievements</h1>
            <p className="text-sm md:text-base text-muted-foreground">Unlock rewards as you master more code.</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Stats Overview */}
            <Card className="col-span-1 sm:col-span-2 lg:col-span-3 bg-primary/5 border-primary/20">
              <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-primary/20 flex items-center justify-center">
                    <Trophy className="w-10 h-10 md:w-14 md:h-14 text-primary" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-1 rounded-full border-2 border-background">
                    0/50
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-xl md:text-2xl font-headline font-bold mb-2">Quest Collection</h2>
                  <p className="text-sm text-muted-foreground mb-4">You haven't unlocked any badges yet. Complete levels to earn your first reward!</p>
                  <Progress value={0} className="h-2 bg-secondary" />
                </div>
              </CardContent>
            </Card>

            {/* Achievement Grid */}
            {ACHIEVEMENTS.map((achievement) => (
              <Card key={achievement.id} className={cn(
                "group relative overflow-hidden transition-all duration-300",
                achievement.isUnlocked ? "bg-card border-primary/40 shadow-lg shadow-primary/5" : "bg-card/40 border-border grayscale opacity-80"
              )}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center shadow-lg",
                      achievement.isUnlocked ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                    )}>
                      <achievement.icon className="w-6 h-6" />
                    </div>
                    {!achievement.isUnlocked && <Lock className="w-4 h-4 text-muted-foreground" />}
                    {achievement.isUnlocked && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-headline font-bold text-foreground">{achievement.title}</h3>
                      <span className={cn(
                        "text-[8px] uppercase font-bold px-1.5 py-0.5 rounded border",
                        achievement.rarity === 'Legendary' ? "text-yellow-500 border-yellow-500/30 bg-yellow-500/10" :
                        achievement.rarity === 'Epic' ? "text-purple-500 border-purple-500/30 bg-purple-500/10" :
                        achievement.rarity === 'Rare' ? "text-blue-500 border-blue-500/30 bg-blue-500/10" :
                        "text-slate-400 border-slate-400/30 bg-slate-400/10"
                      )}>
                        {achievement.rarity}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
                      <span>Progress</span>
                      <span>{achievement.progress}%</span>
                    </div>
                    <Progress value={achievement.progress} className="h-1 bg-secondary" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
