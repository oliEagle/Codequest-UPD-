"use client"

import { SidebarNav } from "@/components/SidebarNav"
import { MOCK_LEADERBOARD, getRankForXp } from "@/lib/ranks"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  User, 
  Mail, 
  Shield, 
  Bell, 
  Settings as SettingsIcon, 
  Award, 
  Zap, 
  Calendar,
  Camera
} from "lucide-react"
import { Switch } from "@/components/ui/switch"

export default function ProfilePage() {
  const userStats = MOCK_LEADERBOARD.find(e => e.isCurrentUser)!
  const currentRank = getRankForXp(userStats.xp)

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background overflow-hidden">
      <SidebarNav />

      <main className="flex-1 overflow-y-auto bg-background pb-20 md:pb-0">
        <div className="max-w-4xl mx-auto p-4 md:p-8 lg:p-12">
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-headline font-bold mb-1 text-foreground">My Profile</h1>
            <p className="text-sm text-muted-foreground">Manage your account and track your growth.</p>
          </header>

          <div className="grid grid-cols-1 gap-8">
            {/* Profile Header Card */}
            <Card className="border-border bg-card overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-primary/20 to-accent/20 relative" />
              <CardContent className="p-6 -mt-12 flex flex-col md:flex-row items-center md:items-end gap-6">
                <div className="relative group">
                  <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-card shadow-xl">
                    <AvatarImage src={userStats.avatar} />
                    <AvatarFallback className="text-2xl">YU</AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-1 right-1 bg-primary text-primary-foreground p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 text-center md:text-left mb-2">
                  <h2 className="text-2xl font-headline font-bold text-foreground">{userStats.name}</h2>
                  <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${currentRank.color}`}>
                      {currentRank.name} Tier
                    </span>
                    <span className="text-xs text-muted-foreground">Level {userStats.level}</span>
                  </div>
                </div>
                <Button className="rounded-full px-6">Edit Profile</Button>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Stats & Progress */}
              <div className="lg:col-span-1 space-y-6">
                <Card className="border-border bg-card">
                  <CardHeader className="p-4 border-b border-border">
                    <CardTitle className="text-sm font-headline font-bold uppercase tracking-wider flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      Quick Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total XP</span>
                      <span className="font-bold text-primary">{userStats.xp.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Current Level</span>
                      <span className="font-bold text-foreground">{userStats.level}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Quests Done</span>
                      <span className="font-bold text-foreground">0</span>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
                        <span className="text-muted-foreground">Next Rank</span>
                        <span className="text-accent">1,000 XP needed</span>
                      </div>
                      <Progress value={0} className="h-1.5" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader className="p-4 border-b border-border">
                    <CardTitle className="text-sm font-headline font-bold uppercase tracking-wider flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-xs text-muted-foreground text-center italic">Joined February 2024</p>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Settings Form */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-border bg-card">
                  <CardHeader className="p-6 border-b border-border">
                    <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      Account Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="username" className="text-xs font-bold uppercase text-muted-foreground">Display Name</Label>
                        <Input id="username" defaultValue={userStats.name} className="bg-secondary/30 border-border" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs font-bold uppercase text-muted-foreground">Email Address</Label>
                        <Input id="email" type="email" placeholder="quester@example.com" className="bg-secondary/30 border-border" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio" className="text-xs font-bold uppercase text-muted-foreground">Short Bio</Label>
                      <Input id="bio" placeholder="Tell the community about yourself..." className="bg-secondary/30 border-border" />
                    </div>
                    <div className="pt-4">
                      <Button className="w-full md:w-auto px-8">Save Changes</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-card">
                  <CardHeader className="p-6 border-b border-border">
                    <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
                      <Shield className="w-5 h-5 text-accent" />
                      Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-sm font-bold">Public Profile</Label>
                        <p className="text-xs text-muted-foreground">Allow others to see your stats and level.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="space-y-0.5">
                        <Label className="text-sm font-bold">Email Notifications</Label>
                        <p className="text-xs text-muted-foreground">Get updates about new levels and community news.</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
