"use client"

import { Heart, Package, Bell, BarChart3 } from "lucide-react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { cn } from "@/lib/utils"

interface DifferentiatorCardProps {
  title: string
  description: string
  icon: string
  area?: string
}

export default function DifferentiatorCard({ title, description, icon, area }: DifferentiatorCardProps) {
  const getIcon = () => {
    switch (icon) {
      case "heart":
        return <Heart className="h-4 w-4 text-primary" />
      case "package":
        return <Package className="h-4 w-4 text-primary" />
      case "bell":
        return <Bell className="h-4 w-4 text-primary" />
      case "barChart":
        return <BarChart3 className="h-4 w-4 text-primary" />
      default:
        return <Heart className="h-4 w-4 text-primary" />
    }
  }

  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-zinc-800 p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-zinc-800 bg-zinc-900 p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-6">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border-[0.75px] border-zinc-800 bg-zinc-800 p-2">{getIcon()}</div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-white">
                {title}
              </h3>
              <h2 className="[&_b]:md:font-semibold [&_strong]:md:font-semibold font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-zinc-400">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
