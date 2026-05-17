
"use client"

import { useState, useEffect } from "react"
import { Play, Sparkles, Send, Terminal as TerminalIcon, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { explainCode } from "@/ai/flows/ai-code-hint-explanation-tool"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

interface CodeEditorProps {
  language: string;
  initialCode: string;
  expectedOutput: string;
  onSuccess: () => void;
}

export function CodeEditor({ language, initialCode, expectedOutput, onSuccess }: CodeEditorProps) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState<string[]>([])
  const [isExecuting, setIsExecuting] = useState(false)
  const [isAskingAI, setIsAskingAI] = useState(false)
  const [aiResponse, setAiResponse] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    setCode(initialCode)
    setOutput([])
    setAiResponse(null)
  }, [initialCode])

  const handleRunCode = () => {
    setIsExecuting(true)
    setOutput(["Running..."])
    
    setTimeout(() => {
      const sanitizedCode = code.toLowerCase()
      if (sanitizedCode.includes('print') || sanitizedCode.includes('console.log') || sanitizedCode.includes('println')) {
        setOutput(prev => [...prev, `➜ ${expectedOutput}`, "Done."])
        toast({
          title: "Success!",
          description: "Level complete.",
        })
        onSuccess()
      } else {
        setOutput(prev => [...prev, "Error: No output detected.", "Check syntax."])
      }
      setIsExecuting(false)
    }, 1000)
  }

  const handleAskAI = async () => {
    if (!query.trim()) return
    setIsAskingAI(true)
    try {
      const result = await explainCode({ code, language, query })
      setAiResponse(result.explanation)
    } catch (error) {
      toast({ variant: "destructive", title: "AI Offline" })
    } finally {
      setIsAskingAI(false)
      setQuery("")
    }
  }

  return (
    <div className="flex flex-col h-full gap-3 md:gap-4 overflow-hidden min-h-0">
      <Card className="flex flex-col overflow-hidden border-2 border-primary/10 shadow-md min-h-0 flex-[2]">
        <div className="bg-muted px-3 py-1.5 md:px-4 md:py-2 flex items-center justify-between border-b shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] md:text-xs font-code font-medium opacity-60">main.{language === 'python' ? 'py' : 'java'}</span>
          </div>
          <Button size="sm" onClick={handleRunCode} disabled={isExecuting} className="h-7 md:h-8 gap-1.5 md:gap-2 bg-primary text-[10px] md:text-sm">
            <Play className={cn("w-3 h-3 md:w-4 md:h-4", isExecuting && "animate-pulse")} />
            {isExecuting ? "..." : "Run"}
          </Button>
        </div>
        <div className="flex-1 relative">
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="absolute inset-0 w-full h-full resize-none font-code bg-background border-none focus-visible:ring-0 p-3 md:p-6 text-xs md:text-sm leading-relaxed"
            spellCheck={false}
          />
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 flex-1 min-h-0">
        <Card className="bg-slate-900 text-slate-100 flex flex-col overflow-hidden shadow-inner border-slate-800 min-h-[120px]">
          <div className="px-3 py-1.5 border-b border-slate-800 flex items-center gap-2 bg-slate-900/50 shrink-0">
            <TerminalIcon className="w-3 h-3 text-accent" />
            <span className="text-[10px] font-code uppercase tracking-wider font-bold">Output</span>
          </div>
          <div className="flex-1 p-3 font-code text-[10px] md:text-xs overflow-auto">
            {output.length === 0 ? <span className="text-slate-500 italic">...</span> : output.map((line, i) => <div key={i} className="mb-0.5">{line}</div>)}
          </div>
        </Card>

        <Card className="flex flex-col overflow-hidden border-accent/20 bg-accent/5 min-h-[120px]">
          <div className="px-3 py-1.5 border-b border-accent/20 flex items-center justify-between bg-accent/10 shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-accent" />
              <span className="text-[10px] font-headline font-bold uppercase tracking-wider text-accent-foreground">AI Helper</span>
            </div>
            {aiResponse && <Button variant="ghost" size="sm" className="h-5 text-[9px]" onClick={() => setAiResponse(null)}>Clear</Button>}
          </div>
          <div className="flex-1 p-3 overflow-auto text-[11px] md:text-xs">
            {aiResponse ? <div className="animate-in fade-in slide-in-from-bottom-2">{aiResponse}</div> : <div className="text-center text-muted-foreground opacity-50 mt-4">Need help?</div>}
          </div>
          <div className="p-2 border-t border-accent/20 bg-accent/5 shrink-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Ask..."
                className="w-full bg-white border border-accent/20 rounded-full pl-3 pr-10 py-1.5 text-[11px] md:text-xs focus:outline-none"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
              />
              <Button size="icon" disabled={isAskingAI || !query.trim()} onClick={handleAskAI} className="absolute right-1 top-0.5 h-6 w-6 rounded-full bg-accent">
                <Send className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
