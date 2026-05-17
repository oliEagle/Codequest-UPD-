"use client"

import { use, useState } from "react"
import { LANGUAGES, getMockLevel } from "@/lib/languages"
import { SidebarNav } from "@/components/SidebarNav"
import { CodeEditor } from "@/components/CodeEditor"
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  CheckCircle2, 
  Trophy,
  Star,
  Zap
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LearnPage({ params }: { params: Promise<{ lang: string; level: string }> }) {
  const resolvedParams = use(params)
  const langId = resolvedParams.lang
  const levelNum = parseInt(resolvedParams.level)
  const language = LANGUAGES.find(l => l.id === langId)
  const levelData = getMockLevel(langId, levelNum)
  
  const [completed, setCompleted] = useState(false)

  if (!language) return <div className="p-8 text-foreground">Language not found</div>

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background overflow-hidden">
      <SidebarNav />

      <main className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        {/* Top Navbar */}
        <header className="h-14 md:h-16 border-b border-border bg-card flex items-center justify-between px-4 md:px-6 shrink-0 z-10">
          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="gap-1 md:gap-2 h-8 px-2 md:px-3 text-xs text-foreground">
                <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            </Link>
            <div className="h-5 w-px bg-border mx-1 md:mx-2" />
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="font-headline font-bold text-sm md:text-lg truncate text-foreground">{language.name}</span>
              <span className="text-muted-foreground text-[10px] md:text-sm whitespace-nowrap">Lvl {levelNum}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <div className="hidden sm:flex items-center gap-2 md:gap-3 w-32 md:w-48">
              <Progress value={(levelNum / 1000) * 100} className="h-1.5 md:h-2 flex-1" />
            </div>
            <div className="flex items-center gap-1 md:gap-2 text-primary">
              <Zap className="w-4 h-4 md:w-5 md:h-5 fill-primary/20" />
              <span className="font-bold text-xs md:text-base">450</span>
            </div>
          </div>
        </header>

        {/* Mobile View: Tabs for Lesson vs Editor */}
        <div className="md:hidden flex-1 flex flex-col min-h-0 bg-background">
          <Tabs defaultValue="lesson" className="flex-1 flex flex-col min-h-0">
            <div className="bg-card border-b border-border px-4 py-2">
              <TabsList className="grid w-full grid-cols-2 h-9 bg-secondary">
                <TabsTrigger value="lesson" className="text-xs h-7 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Lesson</TabsTrigger>
                <TabsTrigger value="editor" className="text-xs h-7 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Code</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="lesson" className="flex-1 m-0 overflow-y-auto bg-background">
              <div className="p-6">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Lesson Content</span>
                </div>
                <h1 className="text-2xl font-headline font-bold mb-4 text-foreground">{levelData.title}</h1>
                <p className="text-muted-foreground text-base leading-relaxed mb-6">{levelData.problem}</p>
                <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 mb-6">
                  <h4 className="font-headline font-bold text-primary mb-1 text-sm flex items-center gap-2">
                    <Star className="w-3 h-3 fill-primary" />
                    Objective
                  </h4>
                  <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                    Master the basics of {language.name} output.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-headline font-bold text-base border-b border-border pb-1 text-foreground">Output</h3>
                  <div className="bg-slate-950 border border-border rounded-xl p-3 font-code text-xs text-green-400">
                    {levelData.expectedOutput}
                  </div>
                </div>
                
                <div className="mt-12 mb-6">
                  {completed && (
                    <Link href={`/learn/${langId}/${levelNum + 1}`} className="block">
                      <Button className="w-full h-12 rounded-xl text-lg font-headline shadow-lg bg-primary text-primary-foreground">
                        Next Quest
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="editor" className="flex-1 m-0 p-4 min-h-0">
              <CodeEditor 
                language={langId}
                initialCode={levelData.initialCode}
                expectedOutput={levelData.expectedOutput}
                onSuccess={() => setCompleted(true)}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Desktop Content Panel */}
        <div className="hidden md:flex flex-1 min-h-0">
          {/* Left: Lesson Panel */}
          <div className="w-[400px] xl:w-[500px] flex flex-col border-r border-border bg-card overflow-y-auto shrink-0">
            <div className="p-8">
              <div className="flex items-center gap-2 text-primary mb-6">
                <BookOpen className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-wider">Lesson Content</span>
              </div>

              <h1 className="text-3xl font-headline font-bold mb-6 leading-tight text-foreground">
                {levelData.title}
              </h1>

              <div className="prose prose-invert prose-slate max-w-none mb-10">
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  {levelData.problem}
                </p>
                <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 mb-6">
                  <h4 className="font-headline font-bold text-primary mb-2 flex items-center gap-2">
                    <Star className="w-4 h-4 fill-primary" />
                    Learning Objective
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    Learn how to output text using the basics of {language.name}.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-headline font-bold text-lg border-b border-border pb-2 mb-4 text-foreground">Required Output</h3>
                <div className="bg-slate-950 border border-border rounded-xl p-4 font-code text-sm text-green-400">
                  {levelData.expectedOutput}
                </div>
              </div>
            </div>

            <div className="mt-auto p-8 border-t border-border bg-secondary/30">
              <div className={cn(
                "p-4 rounded-xl flex items-center gap-4 transition-all duration-500",
                completed ? "bg-green-600 text-white shadow-lg" : "bg-card text-muted-foreground border border-dashed border-border"
              )}>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  {completed ? <CheckCircle2 className="w-6 h-6" /> : <Trophy className="w-6 h-6 opacity-30" />}
                </div>
                <div>
                  <p className="font-bold">{completed ? "Quest Completed!" : "In Progress"}</p>
                  <p className="text-xs opacity-80">{completed ? "Excellent! Proceed to the next." : "Solving..."}</p>
                </div>
              </div>
              
              {completed && (
                <Link href={`/learn/${langId}/${levelNum + 1}`} className="block mt-4">
                  <Button className="w-full h-12 rounded-xl text-lg font-headline shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 text-primary-foreground">
                    Next Level
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Right: Editor Panel */}
          <div className="flex-1 bg-background p-4 lg:p-6 overflow-hidden">
            <CodeEditor 
              language={langId}
              initialCode={levelData.initialCode}
              expectedOutput={levelData.expectedOutput}
              onSuccess={() => setCompleted(true)}
            />
          </div>
        </div>
      </main>
    </div>
  )
}