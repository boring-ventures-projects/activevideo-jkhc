"use client"

import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const steps = [
  {
    number: 1,
    title: "Agenda una Consulta Gratuita",
    description:
      "Agenda una llamada gratuita con nuestro equipo para conocer tu situación actual y metas, y te mostraremos cómo podemos ayudarte a crecer.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary h-6 w-6"
      >
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
    ),
  },
  {
    number: 2,
    title: "Análisis y Estrategia Personalizada",
    description:
      "Analizamos tu clínica y competencia en detalle, y diseñamos un plan de acción 100% personalizado enfocado en atraer más pacientes ideales a tu consulta.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary h-6 w-6"
      >
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2" />
        <path d="M13 17v2" />
        <path d="M13 11v2" />
      </svg>
    ),
  },
  {
    number: 3,
    title: "Implementación de la Estrategia",
    description:
      "Nos encargamos de poner en marcha la estrategia: optimizamos tu visibilidad en Google, lanzamos tus campañas publicitarias y mejoramos tu marca online.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary h-6 w-6"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    number: 4,
    title: "Resultados y Optimización Continua",
    description:
      "Te acompañamos de forma continua: monitoreamos las campañas, te enviamos reportes claros y afinamos la estrategia cada mes para asegurar un crecimiento sostenido.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary h-6 w-6"
      >
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
]

export default function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (timelineRef.current) {
      // Animate the line
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0, transformOrigin: "top" },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 70%",
          },
        },
      )

      // Animate each step
      stepsRef.current.forEach((step, index) => {
        if (step) {
          gsap.fromTo(
            step,
            { opacity: 0, x: -20 },
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              delay: 0.2 + index * 0.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: timelineRef.current,
                start: "top 70%",
              },
            },
          )
        }
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div ref={timelineRef} className="relative max-w-4xl mx-auto">
      {/* Timeline line */}
      <div className="timeline-line absolute left-4 top-0 bottom-0 w-0.5 bg-primary/20 z-0"></div>

      {/* Steps */}
      <div className="relative z-10">
        {steps.map((step, index) => (
          <div key={index} ref={(el) => (stepsRef.current[index] = el)} className="flex gap-6 mb-12 last:mb-0 relative">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white z-10">
              {step.number}
            </div>
            <div className="pt-1">
              <div className="flex items-center mb-2">
                <div className="mr-3">{step.icon}</div>
                <h3 className="text-xl font-bold">{step.title}</h3>
              </div>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
