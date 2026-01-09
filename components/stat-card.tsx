"use client"

import { useRef, useEffect } from "react"
import { DollarSign, Users, Calendar, Globe } from "lucide-react"
import { gsap } from "gsap"

interface StatCardProps {
  value: string
  label: string
  icon: string
}

export default function StatCard({ value, label, icon }: StatCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const numericValue = Number.parseInt(value.replace(/[^0-9]/g, ""))
  const valueRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && valueRef.current) {
            gsap.fromTo(
              valueRef.current,
              { textContent: "0" },
              {
                textContent: numericValue,
                duration: 2,
                ease: "power1.out",
                snap: { textContent: 1 },
                onUpdate: () => {
                  if (valueRef.current) {
                    if (value.includes("k")) {
                      valueRef.current.textContent = `${valueRef.current.textContent}k+`
                    } else if (value.includes("+")) {
                      valueRef.current.textContent = `${valueRef.current.textContent}+`
                    }
                  }
                },
              },
            )
            observer.disconnect()
          }
        })
      },
      { threshold: 0.5 },
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [numericValue, value])

  return (
    <div ref={cardRef} className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
          {icon === "dollar" && <DollarSign className="h-6 w-6 text-primary" />}
          {icon === "users" && <Users className="h-6 w-6 text-primary" />}
          {icon === "calendar" && <Calendar className="h-6 w-6 text-primary" />}
          {icon === "globe" && <Globe className="h-6 w-6 text-primary" />}
        </div>
        <div ref={valueRef} className="text-3xl font-bold text-gray-900">
          0
        </div>
        <div className="text-sm text-gray-600 mt-1">{label}</div>
      </div>
    </div>
  )
}
