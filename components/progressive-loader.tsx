"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface ProgressiveLoaderProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function ProgressiveLoader({ children, className, delay = 100 }: ProgressiveLoaderProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Simulate progressive loading with a small delay
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, delay)

    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div className={cn("transition-opacity duration-500", isLoaded ? "opacity-100" : "opacity-0", className)}>
      {children}
    </div>
  )
}
