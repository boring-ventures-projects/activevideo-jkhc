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

export default function ProcessTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<(HTMLDivElement | null)[]>([])
  const labelsRef = useRef<(HTMLDivElement | null)[]>([])
  const connectorsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (timelineRef.current && progressRef.current) {
      // Create a timeline for the progress bar
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 0.5,
        },
      })

      // Animate the progress bar
      tl.to(progressRef.current, {
        scaleX: 1,
        duration: 1,
        ease: "none",
      })

      // Animate each step
      stepsRef.current.forEach((step, index) => {
        if (step) {
          // Create a separate timeline for each step
          const stepTl = gsap.timeline({
            scrollTrigger: {
              trigger: step,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          })

          // Animate the step
          stepTl
            .fromTo(
              step.querySelector(".step-number"),
              { scale: 0, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
            )
            .fromTo(
              step.querySelector(".step-content"),
              { x: -20, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.4 },
              "-=0.2",
            )
            .fromTo(
              step.querySelector(".step-icon"),
              { y: 10, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.4 },
              "-=0.3",
            )
        }
      })

      // Animate the connectors
      connectorsRef.current.forEach((connector, index) => {
        if (connector) {
          gsap.fromTo(
            connector,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 0.6,
              ease: "power1.inOut",
              scrollTrigger: {
                trigger: connector,
                start: "top 70%",
                toggleActions: "play none none reverse",
              },
            },
          )
        }
      })

      // Animate the labels
      labelsRef.current.forEach((label, index) => {
        if (label) {
          gsap.fromTo(
            label,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              delay: 0.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: label,
                start: "top 80%",
                toggleActions: "play none none reverse",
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
      {/* Timeline horizontal bar */}
      <div className="absolute left-0 right-0 top-6 h-1 bg-gray-200 z-0">
        <div
          ref={progressRef}
          className="absolute top-0 left-0 h-full bg-primary origin-left"
          style={{ transform: "scaleX(0)" }}
        ></div>
      </div>

      {/* Steps */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div key={index} ref={(el) => (stepsRef.current[index] = el)} className="relative pt-12">
            {/* Step number circle */}
            <div className="step-number absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white z-10 border-4 border-white shadow-md">
              {step.number}
            </div>

            {/* Connector line between steps (except for the last one) */}
            {index < steps.length - 1 && (
              <div
                ref={(el) => (connectorsRef.current[index] = el)}
                className="absolute top-6 left-[calc(50%+12px)] h-1 bg-primary origin-left transform-gpu"
                style={{
                  width: "calc(100% - 12px)",
                  transformOrigin: "left center",
                }}
              ></div>
            )}

            {/* Step content */}
            <div
              ref={(el) => (labelsRef.current[index] = el)}
              className="bg-white p-4 rounded-lg shadow-sm text-center"
            >
              <div className="step-icon flex justify-center mb-3">{step.icon}</div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <div className="step-content">
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
