"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap } from "gsap"

// Array de logos con los nuevos logos médicos
const logos = [
  { id: 1, src: "/images/new-client-logo-1.png", alt: "Dra. Michelle Pérez - Medicina Estética Integral" },
  { id: 2, src: "/images/new-client-logo-2.png", alt: "OdontoElite - Tu felicidad al alcance de una sonrisa" },
  { id: 3, src: "/images/new-client-logo-3.png", alt: "Dra. Daniela Segales - Cirugía Plástica" },
  { id: 4, src: "/images/new-client-logo-4.png", alt: "Dra. Jhosseline Corrales A. - Especialista en Ortodoncia" },
  { id: 5, src: "/images/new-client-logo-5.png", alt: "MH Medhouse" },
  { id: 6, src: "/images/new-client-logo-6.png", alt: "Dra. Carla Andrea Antezana Saavedra - Medicina Estética" },
  { id: 7, src: "/images/new-client-logo-7.png", alt: "Dra. Carola Cáceres - Nutrióloga Clínica y Funcional" },
  // Duplicar los logos para crear un efecto de desplazamiento continuo
  { id: 8, src: "/images/new-client-logo-1.png", alt: "Dra. Michelle Pérez - Medicina Estética Integral" },
  { id: 9, src: "/images/new-client-logo-2.png", alt: "OdontoElite - Tu felicidad al alcance de una sonrisa" },
  { id: 10, src: "/images/new-client-logo-3.png", alt: "Dra. Daniela Segales - Cirugía Plástica" },
  { id: 11, src: "/images/new-client-logo-4.png", alt: "Dra. Jhosseline Corrales A. - Especialista en Ortodoncia" },
  { id: 12, src: "/images/new-client-logo-5.png", alt: "MH Medhouse" },
  { id: 13, src: "/images/new-client-logo-6.png", alt: "Dra. Carla Andrea Antezana Saavedra - Medicina Estética" },
  { id: 14, src: "/images/new-client-logo-7.png", alt: "Dra. Carola Cáceres - Nutrióloga Clínica y Funcional" },
]

export default function LogoScroller() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const scrollerInnerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollerElement = scrollerRef.current
    const scrollerInnerElement = scrollerInnerRef.current

    if (!scrollerElement || !scrollerInnerElement) return

    // Clone the scroller inner element
    const scrollerContent = Array.from(scrollerInnerElement.children)
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true)
      scrollerInnerElement.appendChild(duplicatedItem)
    })

    // Set up the animation
    gsap.to(scrollerInnerElement, {
      x: "-50%",
      ease: "none",
      duration: 8, // Reducido de 15 a 8 segundos para ser mucho más rápido
      repeat: -1,
    })

    return () => {
      // Cleanup
    }
  }, [])

  return (
    <div className="relative overflow-hidden" ref={scrollerRef}>
      <div className="flex items-center space-x-20" ref={scrollerInnerRef}>
        {logos.map((logo) => (
          <div
            key={logo.id}
            className="flex-shrink-0 h-[50px] w-[120px] sm:h-[60px] sm:w-[140px] md:h-[80px] md:w-[180px] lg:h-[94px] lg:w-[222px] relative grayscale hover:grayscale-0 transition-all duration-300"
          >
            <Image
              src={logo.src || "/placeholder.svg"}
              alt={logo.alt}
              fill
              className="object-contain"
              loading="lazy"
              sizes="222px"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
