"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface FlickeringGridProps {
  className?: string
  squareSize?: number
  gridGap?: number
  color?: string
  maxOpacity?: number
  flickerChance?: number
  height?: number
  width?: number
}

export function FlickeringGrid({
  className,
  squareSize = 4,
  gridGap = 6,
  color = "#6B7280",
  maxOpacity = 0.5,
  flickerChance = 0.1,
  height = 800,
  width = 800,
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const requestRef = useRef<number>()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    // Create intersection observer to only animate when visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting)
        })
      },
      { threshold: 0.1 },
    )

    observer.observe(canvas)

    const totalSize = squareSize + gridGap
    const numRows = Math.ceil(height / totalSize)
    const numCols = Math.ceil(width / totalSize)

    // Reduce the number of squares for better performance
    const skipFactor = 2 // Only render every nth square

    // Create a grid of squares with random opacity
    const squares: { x: number; y: number; opacity: number; nextUpdate: number }[] = []
    for (let row = 0; row < numRows; row += skipFactor) {
      for (let col = 0; col < numCols; col += skipFactor) {
        squares.push({
          x: col * totalSize,
          y: row * totalSize,
          opacity: Math.random() * maxOpacity,
          nextUpdate: Math.random() * 100, // Randomize next update time
        })
      }
    }

    // Animation function with throttling
    let lastTime = 0
    const fps = 15 // Limit to 15 FPS for better performance

    function animate(timestamp: number) {
      if (!isVisible) {
        requestRef.current = requestAnimationFrame(animate)
        return
      }

      // Throttle frame rate
      if (timestamp - lastTime < 1000 / fps) {
        requestRef.current = requestAnimationFrame(animate)
        return
      }

      lastTime = timestamp
      ctx.clearRect(0, 0, width, height)

      // Draw each square
      for (const square of squares) {
        // Only update some squares each frame
        square.nextUpdate--
        if (square.nextUpdate <= 0) {
          if (Math.random() < flickerChance) {
            square.opacity = Math.random() * maxOpacity
          }
          square.nextUpdate = Math.random() * 100
        }

        ctx.fillStyle = `${color}${Math.round(square.opacity * 255)
          .toString(16)
          .padStart(2, "0")}`
        ctx.fillRect(square.x, square.y, squareSize, squareSize)
      }

      requestRef.current = requestAnimationFrame(animate)
    }

    requestRef.current = requestAnimationFrame(animate)

    return () => {
      observer.disconnect()
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current)
      }
    }
  }, [squareSize, gridGap, color, maxOpacity, flickerChance, height, width, isVisible])

  return <canvas ref={canvasRef} height={height} width={width} className={cn("h-full w-full", className)} />
}
