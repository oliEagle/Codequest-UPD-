"use client"

import { SidebarNav } from "@/components/SidebarNav"
import { MOCK_LEADERBOARD, getRankForXp, getNextRank, RANK_TIERS } from "@/lib/ranks"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, Medal, Crown, Star, TrendingUp, Gem } from "lucide-react"
import { cn } from "@/lib/utils"

export default function RankingsPage() {
  const userStats = MOCK_LEADERBOARD.find(e => e.isCurrentUser)!
  const currentRank = getRankForXp(userStats.xp)
  const nextRank = getNextRank(userStats.xp)
  
  const xpProgress = nextRank 
    ? ((userStats.xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100 
    : 100

  const getRankIcon = (index: number) => {
    switch(index) {
      case 0: return <Crown className="w-5 h-5 md:w-6 md:h-6 text-yellow-500" />
      case 1: return <Medal className="w-5 h-5 md:w-6 md:h-6 text-slate-400" />
      case 2: return <Medal className="w-5 h-5 md:w-6 md:h-6 text-orange-400" />
      default: return <span className="text-sm md:text-lg font-bold text-muted-foreground">#{index + 1}</span>
    }
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background overflow-hidden">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto bg-background pb-20 md:pb-0">
        <div className="max-w-5xl mx-auto p-4 md:p-8 lg:p-12">
          <header className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl font-headline font-bold mb-1 md:mb-2 text-foreground">Leaderboard</h1>
            <p className="text-sm md:text-base text-muted-foreground">Measure up against the world's best.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* User Current Rank Summary */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-2 border-primary/20 shadow-xl overflow-hidden bg-card">
                <div className={cn("h-20 md:h-24 flex items-center justify-center relative", currentRank.color)}>
                  <Star className="w-10 h-10 md:w-12 md:h-12 fill-current opacity-20 absolute" />
                  <h3 className="text-xl md:text-2xl font-headline font-bold uppercase tracking-tighter z-10 text-foreground">{currentRank.name} Tier</h3>
                </div>
                <CardContent className="p-4 md:p-6 -mt-8 md:-mt-10">
                  <div className="flex flex-col items-center">
                    <Avatar className="w-16 h-16 md:w-20 md:h-20 border-4 border-card shadow-lg mb-4">
                      <AvatarImage src={userStats.avatar} />
                      <AvatarFallback>YU</AvatarFallback>
                    </Avatar>
                    <div className="text-center mb-6">
                      <h2 className="text-lg md:text-xl font-bold text-foreground">{userStats.name}</h2>
                      <p className="text-xs md:text-sm text-muted-foreground">Global Rank #6</p>
                    </div>

                    <div className="w-full space-y-3">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase">XP Progress</span>
                        <span className="text-xs font-bold text-foreground">{userStats.xp.toLocaleString()} / {nextRank?.minXp.toLocaleString() ?? 'MAX'}</span>
                      </div>
                      <Progress value={xpProgress} className="h-2 md:h-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hidden sm:block bg-card border-border">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-base md:text-lg flex items-center gap-2 text-foreground">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    Progression
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6 pt-0 md:pt-0 space-y-4">
                  {RANK_TIERS.map((tier, i) => {
                    const isReached = userStats.xp >= tier.minXp
                    return (
                      <div key={i} className="flex items-center gap-3 opacity-90">
                        <div className={cn(
                          "w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center shrink-0",
                          isReached ? tier.color : "bg-secondary text-muted-foreground opacity-40"
                        )}>
                          {tier.name === 'Diamond' ? <Gem className="w-3 h-3 md:w-4 md:h-4" /> : 
                           tier.name === 'Grandmaster' ? <Crown className="w-3 h-3 md:w-4 md:h-4" /> :
                           <Trophy className="w-3 h-3 md:w-4 md:h-4" />}
                        </div>
                        <div className="flex-1">
                          <div className={cn("text-[10px] md:text-xs font-bold", !isReached ? "text-muted-foreground" : "text-foreground")}>{tier.name}</div>
                          <div className="text-[9px] md:text-[10px] text-muted-foreground">{tier.minXp.toLocaleString()} XP</div>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>

            {/* Leaderboard */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg border-border overflow-hidden bg-card">
                <CardHeader className="border-b border-border bg-card/50 p-4">
                  <CardTitle className="flex items-center justify-between text-base md:text-lg text-foreground">
                    <span>Rankings</span>
                    <div className="px-2 py-0.5 rounded-full bg-secondary text-[8px] md:text-[10px] font-bold uppercase text-muted-foreground">All Time</div>
                  </CardTitle>
                </CardHeader>
                <div className="divide-y divide-border">
                  {MOCK_LEADERBOARD.map((entry, index) => (
                    <div 
                      key={entry.id} 
                      className={cn(
                        "p-3 md:p-4 flex items-center gap-3 md:gap-4 transition-colors",
                        entry.isCurrentUser ? "bg-primary/10 border-l-4 border-l-primary" : "hover:bg-secondary/30"
                      )}
                    >
                      <div className="w-8 md:w-10 flex justify-center shrink-0">
                        {getRankIcon(index)}
                      </div>
                      <Avatar className="w-8 h-8 md:w-10 md:h-10 border border-border shadow-sm shrink-0">
                        <AvatarImage src={entry.avatar} />
                        <AvatarFallback>{entry.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-xs md:text-base truncate flex items-center gap-2 text-foreground">
                          {entry.name}
                          {entry.isCurrentUser && <span className="bg-primary text-[7px] md:text-[8px] text-primary-foreground px-1.5 py-0.5 rounded-full uppercase tracking-tighter">You</span>}
                        </div>
                        <div className="text-[10px] md:text-xs text-muted-foreground">Level {entry.level}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-headline font-bold text-primary text-xs md:text-base">{entry.xp.toLocaleString()}</div>
                        <div className="text-[8px] md:text-[10px] text-muted-foreground uppercase font-medium tracking-tighter">XP</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}