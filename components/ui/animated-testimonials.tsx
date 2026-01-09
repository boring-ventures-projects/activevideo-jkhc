"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useEffect, useState, useRef, useCallback } from "react"
import { cn } from "@/lib/utils"

type Testimonial = {
  quote: string
  name: string
  designation: string
  src: string
  emoji?: string
}

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
  className,
}: {
  testimonials: Testimonial[]
  autoplay?: boolean
  className?: string
}) => {
  const [active, setActive] = useState(0)
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Memoize handlers to prevent recreating functions on each render
  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length)
  }, [testimonials.length])

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [testimonials.length])

  const isActive = useCallback(
    (index: number) => {
      return index === active
    },
    [active],
  )

  // Cleanup autoplay timer on unmount
  useEffect(() => {
    if (autoplay) {
      autoplayTimerRef.current = setInterval(handleNext, 5000)
    }

    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current)
      }
    }
  }, [autoplay, handleNext])

  // Optimize random rotation to avoid layout shifts
  const randomRotateY = useCallback(() => {
    return Math.floor(Math.random() * 11) - 5 // Reduced range for better performance
  }, [])

  return (
    <div className={cn("max-w-sm md:max-w-4xl mx-auto px-4 md:px-8 lg:px-12 py-20", className)}>
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
          <div className="relative h-80 w-full">
            <AnimatePresence mode="wait">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    z: -50, // Reduced z-distance for better performance
                    rotate: randomRotateY(),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.7,
                    scale: isActive(index) ? 1 : 0.95,
                    z: isActive(index) ? 0 : -50, // Reduced z-distance
                    rotate: isActive(index) ? 0 : randomRotateY(),
                    zIndex: isActive(index) ? 999 : testimonials.length + 2 - index,
                    y: isActive(index) ? [0, -40, 0] : 0, // Reduced animation distance
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 50, // Reduced z-distance
                    rotate: randomRotateY(),
                  }}
                  transition={{
                    duration: 0.3, // Reduced duration
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 origin-bottom"
                  style={{
                    willChange: "transform, opacity", // Hint to browser for optimization
                    backfaceVisibility: "hidden", // Prevent flickering
                  }}
                >
                  <Image
                    src={testimonial.src || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={500}
                    height={500}
                    draggable={false}
                    className="h-full w-full rounded-3xl object-cover object-center"
                    loading={index === 0 ? "eager" : "lazy"} // Only load first image eagerly
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex justify-between flex-col py-4">
          <motion.div
            key={active}
            initial={{
              y: 10, // Reduced distance
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: -10, // Reduced distance
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
              ease: "easeInOut",
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{testimonials[active].emoji}</span>
              <div>
                <h3 className="text-2xl font-bold text-foreground">{testimonials[active].name}</h3>
                <p className="text-sm text-muted-foreground">{testimonials[active].designation}</p>
              </div>
            </div>
            <p className="text-lg text-muted-foreground mt-8">{testimonials[active].quote}</p>
          </motion.div>
          <div className="flex gap-4 pt-12 md:pt-0">
            <button
              onClick={handlePrev}
              className="h-7 w-7 rounded-full bg-secondary flex items-center justify-center group/button"
              aria-label="Testimonio anterior"
            >
              <ArrowLeft className="h-5 w-5 text-foreground group-hover/button:rotate-12 transition-transform duration-300" />
            </button>
            <button
              onClick={handleNext}
              className="h-7 w-7 rounded-full bg-secondary flex items-center justify-center group/button"
              aria-label="Testimonio siguiente"
            >
              <ArrowRight className="h-5 w-5 text-foreground group-hover/button:-rotate-12 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
