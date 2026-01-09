"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoPlayer } from "@/components/video-player"

const testimonials = [
  {
    id: 1,
    content:
      "Pasé de tener 5 operaciones de nariz al mes a más de 20. El contenido, los anuncios y el trabajo en conjunto con ACTIVE marcaron un antes y un después en mi consulta.",
    name: "Dr. Hans Méndez",
    role: "Otorrinolaringólogo",
    avatar: "/images/dr-mendez.jpg",
    type: "text",
    emoji: "👃",
  },
  {
    id: 2,
    content:
      "Antes mi página era solo una red más... ahora proyecta autoridad, confianza y profesionalismo. Estoy orgulloso de la imagen que hoy transmito.",
    name: "Dr. Luis Camacho",
    role: "Traumatólogo",
    avatar: "/images/dr-camacho.jpg",
    type: "text",
    emoji: "🦴",
  },
  {
    id: 3,
    content:
      "Los mensajes no paran de llegar. Nuestro perfil está activo, profesional y cada vez más pacientes nos conocen gracias a la estrategia de contenido y campañas.",
    name: "OdontoÉlite",
    role: "Clínica Dental",
    avatar: "/images/odontoelite.jpg",
    type: "text",
    emoji: "😁",
  },
  {
    id: 4,
    content:
      "Con ACTIVE encontré mucho más que una agencia: construyeron mi branding desde cero y hoy mi marca médica tiene identidad, estilo y propósito.",
    name: "Dra. Michelle Pérez",
    role: "Medicina Estética",
    avatar: "/images/dra-perez.jpg",
    type: "text",
    emoji: "💉",
  },
  {
    id: 5,
    content:
      "Hoy la gente me reconoce. Soy un referente en mi ciudad y eso es gracias a la estrategia que hicimos con ACTIVE: posicionamiento real, constante y humano.",
    name: "Dra. Ballesteros",
    role: "Medicina Estética Ortomolecular",
    avatar: "/images/dra-ballesteros.jpg",
    type: "text",
    emoji: "✨",
  },
  {
    id: 6,
    content:
      "Ahora tengo presencia digital. El contenido que antes no sabía cómo mostrar, hoy se ve, se siente profesional y me conecta con pacientes reales.",
    name: "Dr. Humberto Garcia",
    role: "Cirugía Plástica",
    avatar: "/images/dr-humberto-garcia.jpg",
    type: "text",
    emoji: "🎥",
  },
  {
    id: 7,
    content:
      "ACTIVE me ayudó a entrar con fuerza a la era digital. Por fin estoy mostrando lo que hago con seriedad, profesionalismo y estrategia clara.",
    name: "Dra. Segales",
    role: "Cirugía Plástica Reconstructiva",
    avatar: "/images/dra-segales.jpg",
    type: "text",
    emoji: "🧑‍⚕️",
  },
]

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((current + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length)
  }

  const testimonial = testimonials[current]

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="grid md:grid-cols-2">
        {/* Video/Image Column */}
        <div className="bg-gray-100 flex items-center justify-center h-[400px]">
          {testimonial.type === "video" ? (
            <div className="w-full h-full">
              <VideoPlayer
                src={testimonial.videoSrc}
                poster="/images/testimonial-poster.jpg"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="p-8 flex flex-col items-center justify-center text-center">
              <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-primary/20">
                <Image
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-4xl mb-2">{testimonial.emoji}</div>
              <div className="flex items-center justify-center mt-2">
                <span className="text-yellow-500">★★★★★</span>
              </div>
            </div>
          )}
        </div>

        {/* Testimonial Content Column */}
        <div className="p-8 flex flex-col justify-center">
          <div className="mb-6">
            <svg className="h-8 w-8 text-primary/40" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <p className="text-lg mb-6 text-gray-700">{testimonial.content}</p>
          <div className="flex items-center">
            <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
              <Image
                src={testimonial.avatar || "/placeholder.svg"}
                alt={testimonial.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
              <p className="text-sm text-gray-600">{testimonial.role}</p>
            </div>
          </div>
          <div className="flex items-center mt-8">
            <Button variant="outline" size="icon" className="mr-2" onClick={prev} disabled={testimonials.length <= 1}>
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Anterior</span>
            </Button>
            <div className="flex space-x-1">
              {testimonials.map((_, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  className={`w-2 h-2 p-0 rounded-full ${index === current ? "bg-primary" : "bg-primary/20"}`}
                  onClick={() => setCurrent(index)}
                >
                  <span className="sr-only">Testimonio {index + 1}</span>
                </Button>
              ))}
            </div>
            <Button variant="outline" size="icon" className="ml-2" onClick={next} disabled={testimonials.length <= 1}>
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">Siguiente</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
