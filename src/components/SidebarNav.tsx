"use client"

import { 
  Home, 
  Map, 
  Settings, 
  User, 
  Trophy, 
  LogOut,
  Flame,
  LayoutGrid
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Home", icon: Home, href: "/" },
  { name: "Quests", icon: Map, href: "/dashboard" },
  { name: "Ranks", icon: Trophy, href: "/rankings" },
  { name: "Badges", icon: LayoutGrid, href: "/achievements" },
  { name: "Profile", icon: User, href: "/profile" },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col h-full bg-sidebar border-r border-sidebar-border w-20 lg:w-64 transition-all shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
            <Flame className="w-6 h-6" />
          </div>
          <span className="font-headline font-bold text-xl hidden lg:block text-foreground">LangQuest</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-lg transition-colors group",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className={cn("w-6 h-6 shrink-0", !isActive && "group-hover:scale-110 transition-transform")} />
                <span className="font-medium hidden lg:block">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-2">
          <Link
            href="/settings"
            className="flex items-center gap-4 px-4 py-3 rounded-lg text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors group"
          >
            <Settings className="w-6 h-6 shrink-0 group-hover:rotate-45 transition-transform" />
            <span className="font-medium hidden lg:block">Settings</span>
          </Link>
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors group">
            <LogOut className="w-6 h-6 shrink-0 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium hidden lg:block">Log Out</span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border px-2 py-2 flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 p-2 rounded-xl transition-colors min-w-[64px]",
                isActive ? "text-primary bg-primary/10" : "text-muted-foreground"
              )}
            >
              <item.icon className={cn("w-6 h-6", isActive && "fill-primary/20")} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.name}</span>
            </Link>
          )
        })}
      </div>
    </>
  )
}