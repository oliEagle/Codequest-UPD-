"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Language } from "@/lib/languages"
import * as Icons from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface LanguageCardProps {
  language: Language;
  progress: number;
}

export function LanguageCard({ language, progress }: LanguageCardProps) {
  // Use a fallback for dynamic icons since we're using string names
  const IconComponent = (Icons as any)[language.icon] || Icons.Code

  // Always start at Level 1 for new quests
  const currentLevel = progress === 0 ? 1 : Math.max(1, Math.floor(progress * 10));

  return (
    <Link href={`/learn/${language.id}/${currentLevel}`}>
      <Card className="group relative overflow-hidden h-full hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 bg-card/80 backdrop-blur-sm shadow-xl">
        <div className="p-6">
          <div className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3",
            language.color
          )}>
            <IconComponent className="w-8 h-8" />
          </div>
          
          <h3 className="text-2xl font-headline font-bold mb-2 group-hover:text-primary transition-colors text-foreground">{language.name}</h3>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            {language.description}
          </p>

          <div className="space-y-2 mt-auto">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-muted-foreground uppercase tracking-wider">Quest Progress</span>
              <span className="text-primary font-bold">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2 bg-secondary" />
            <p className="text-[10px] text-muted-foreground italic mt-2">Level {currentLevel} of 1000</p>
          </div>
        </div>
        
        <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
      </Card>
    </Link>
  )
}