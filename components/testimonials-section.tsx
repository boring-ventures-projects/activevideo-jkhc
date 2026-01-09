"use client"

import { AnimatedTestimonials } from "@/components/ui/animated-testimonials"

const testimonials = [
  {
    quote:
      "La comunicación en mi profesión es muy importante, estoy seguro de que aunque soy bastante reconocido en mi área, me ayudará a potenciar mi marca y lograre actualizarme.",
    name: "Dr. Humberto Garcia",
    designation: "Médico Cirujano Plástico",
    src: "/images/dr-humberto-garcia.jpg",
    emoji: "🎥",
  },
  {
    quote:
      "Me encanto la experiencia de trabajar con Active Marketing, porque me ayudo a mejorar mi marca y ahora soy una referente de mi especialidad en mi ciudad actual.",
    name: "Dra. Ballesteros",
    designation: "Medicina estética ortomolecular",
    src: "/images/dra-ballesteros.jpg",
    emoji: "✨",
  },
  {
    quote: "Siento que mi perfil como médico se destacó más desde que realizo mis videos con active marketing.",
    name: "Dra. Antezana",
    designation: "Medicina estética",
    src: "/images/dra-antezana.jpg",
    emoji: "💉",
  },
  {
    quote:
      "Pasé de tener 5 operaciones de nariz al mes a más de 20. El contenido, los anuncios y el trabajo en conjunto con ACTIVE marcaron un antes y un después en mi consulta.",
    name: "Dr. Hans Méndez",
    designation: "Otorrinolaringólogo",
    src: "/images/dr-mendez.jpg",
    emoji: "👃",
  },
  {
    quote:
      "Antes mi página era solo una red más... ahora proyecta autoridad, confianza y profesionalismo. Estoy orgulloso de la imagen que hoy transmito.",
    name: "Dr. Luis Camacho",
    designation: "Traumatólogo",
    src: "/images/dr-camacho.jpg",
    emoji: "🦴",
  },
  {
    quote:
      "Los mensajes no paran de llegar. Nuestro perfil está activo, profesional y cada vez más pacientes nos conocen gracias a la estrategia de contenido y campañas.",
    name: "OdontoÉlite",
    designation: "Clínica Dental",
    src: "/images/odontoelite.jpg",
    emoji: "😁",
  },
  {
    quote:
      "Con ACTIVE encontré mucho más que una agencia: construyeron mi branding desde cero y hoy mi marca médica tiene identidad, estilo y propósito.",
    name: "Dra. Michelle Pérez",
    designation: "Medicina Estética",
    src: "/images/dra-perez.jpg",
    emoji: "💉",
  },
  {
    quote:
      "ACTIVE me ayudó a entrar con fuerza a la era digital. Por fin estoy mostrando lo que hago con seriedad, profesionalismo y estrategia clara.",
    name: "Dra. Segales",
    designation: "Cirugía Plástica Reconstructiva",
    src: "/images/dra-segales.jpg",
    emoji: "🧑‍⚕️",
  },
]

export default function TestimonialsSection() {
  return <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
}
