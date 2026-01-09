"use client"

import { Calendar, BarChart3, CheckCircle, Search } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/stepper"

const PROCESS_PHASES = [
  {
    id: "process-1",
    step: 0,
    title: "Consulta Gratuita",
    description: "Agenda una llamada de 30 minutos para conocer tu situación actual y objetivos.",
    details: ["Consultoría sin costo", "Análisis preliminar"],
    icon: <Calendar className="h-4 w-4" />,
  },
  {
    id: "process-2",
    step: 1,
    title: "Estrategia Personalizada",
    description: "Analizamos tu competencia y diseñamos un plan 100% personalizado.",
    details: ["Análisis de competencia", "Plan de acción específico"],
    icon: <Search className="h-4 w-4" />,
  },
  {
    id: "process-3",
    step: 2,
    title: "Implementación",
    description: "Optimizamos tu presencia online y lanzamos campañas publicitarias.",
    details: ["SEO médico", "Campañas segmentadas"],
    icon: <CheckCircle className="h-4 w-4" />,
  },
  {
    id: "process-4",
    step: 3,
    title: "Resultados y Optimización",
    description: "Monitoreamos continuamente y optimizamos para crecimiento sostenido.",
    details: ["Reportes mensuales", "Optimización continua"],
    icon: <BarChart3 className="h-4 w-4" />,
  },
]

export default function ProcessScrollTimeline() {
  const [activeStep, setActiveStep] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Use IntersectionObserver to only activate when visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting)
        })
      },
      { threshold: 0.1, rootMargin: "100px" },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!isAutoPlaying || !isVisible) return

    // Clear any existing timer
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current)
    }

    // Set up new timer only when component is visible
    autoplayTimerRef.current = setInterval(() => {
      setActiveStep((prev) => {
        const nextStep = prev + 1
        if (nextStep >= PROCESS_PHASES.length) {
          // Reset to beginning after completing all steps
          return 0
        }
        return nextStep
      })
    }, 3000) // Increased from 2000ms to 3000ms for better performance

    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current)
      }
    }
  }, [isAutoPlaying, isVisible])

  const handleStepClick = (step: number) => {
    setActiveStep(step)
    // Auto-play continues even when user interacts
  }

  return (
    <section ref={sectionRef} id="proceso" className="w-full py-24 bg-white">
      <div className="container px-6">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center justify-center px-4 py-1 bg-gray-100 rounded-full mb-4">
            <span className="text-sm font-medium text-gray-700">Proceso Eficiente</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">Nuestro Proceso en 4 Pasos</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Te acompañamos en cada etapa para hacer crecer tu consulta médica con estrategias personalizadas.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Stepper value={activeStep} onValueChange={handleStepClick} orientation="vertical" className="w-full">
            {PROCESS_PHASES.map(({ id, step, title, description, details, icon }) => (
              <StepperItem
                key={id}
                step={step}
                completed={step < activeStep}
                className="relative items-start [&:not(:last-child)]:pb-10"
              >
                <StepperTrigger className="items-start pb-12 last:pb-0 w-full">
                  <StepperIndicator className="size-8 bg-gray-100 data-[state=active]:bg-primary data-[state=completed]:bg-primary transition-all duration-300">
                    {icon}
                  </StepperIndicator>
                  <div className="mt-0.5 space-y-2 px-4 text-left">
                    <StepperTitle className="text-xl font-semibold">{title}</StepperTitle>
                    <StepperDescription className="text-base text-gray-600">{description}</StepperDescription>

                    <div className="mt-4 space-y-2">
                      {details.map((detail, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-primary" /> {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </StepperTrigger>
                {step < PROCESS_PHASES.length - 1 && (
                  <StepperSeparator className="absolute inset-y-0 left-4 top-[calc(2rem+0.125rem)] -order-1 m-0 -translate-x-1/2 group-data-[orientation=vertical]/stepper:h-[calc(100%-2rem-0.25rem)] transition-colors duration-300" />
                )}
              </StepperItem>
            ))}
          </Stepper>
        </div>
      </div>
    </section>
  )
}
