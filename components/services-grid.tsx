"use client"

import type React from "react"

import { Award, Search, Target, Palette, User, Megaphone, Users, MessageCircle, Video, Globe } from "lucide-react"

interface Service {
  icon: React.ElementType
  title: string
  description: string
  bgColor: string
}

const services: Service[] = [
  {
    icon: Award,
    title: "Branding Médico",
    description:
      "Te diferencia del resto y posiciona tu consulta como una marca confiable, profesional y visualmente coherente desde el primer vistazo.",
    bgColor: "bg-black",
  },
  {
    icon: Search,
    title: "Posicionamiento SEO Médico",
    description:
      "Haz que tu marca sea fácil de encontrar. Aumenta tu visibilidad en Google, redes y WhatsApp para convertir búsquedas en pacientes reales.",
    bgColor: "bg-green-500",
  },
  {
    icon: Target,
    title: "Diseño Estratégico",
    description:
      "Convierte tus ideas en una estrategia mensual clara, enfocada en atraer, posicionar y generar citas constantes.",
    bgColor: "bg-black",
  },
  {
    icon: Palette,
    title: "Artes Gráficos",
    description:
      "Construyen autoridad y confianza con cada publicación. Refuerza tu imagen profesional y mantiene activa tu presencia.",
    bgColor: "bg-green-500",
  },
  {
    icon: User,
    title: "Marca Personal",
    description:
      "Te posicionan como referente en tu especialidad. Generan confianza, conexión real, credibilidad y atraen pacientes a través de tu voz.",
    bgColor: "bg-black",
  },
  {
    icon: Megaphone,
    title: "Paid Media",
    description:
      "Multiplica tu alcance y convierte seguidores en pacientes. Atrae más mensajes, citas y resultados con campañas estratégicas.",
    bgColor: "bg-green-500",
  },
  {
    icon: Users,
    title: "Community Manager",
    description:
      "Convierte tu perfil en una consulta digital activa. Mantiene tu comunidad atendida, dinámica y en constante crecimiento.",
    bgColor: "bg-black",
  },
  {
    icon: MessageCircle,
    title: "Asistente Inteligente WhatsApp",
    description:
      "Convierte mensajes en citas automáticamente. Atiende 24 horas al día, 7 días a la semana sin perder oportunidades ni pacientes.",
    bgColor: "bg-green-500",
  },
  {
    icon: Video,
    title: "Edición de Vídeo",
    description:
      "Convierte cualquier grabación en contenido profesional, atractivo y alineado con tu marca para redes sociales.",
    bgColor: "bg-black",
  },
  {
    icon: Globe,
    title: "Página Web Médica",
    description:
      "Toda la información que un paciente necesita: especialidad, servicios, fotos, ubicación, botón de WhatsApp, videos y testimonios. Ideal para campañas y agendamiento directo.",
    bgColor: "bg-green-500",
  },
]

export default function ServicesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {services.map((service, index) => {
        const IconComponent = service.icon
        return (
          <div
            key={index}
            className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:-translate-y-1"
          >
            {/* Icon with black or green background */}
            <div
              className={`w-14 h-14 rounded-xl ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
            >
              <IconComponent className="h-7 w-7 text-white" />
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors">
              {service.description}
            </p>

            {/* Hover effect overlay */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent to-transparent group-hover:from-gray-50/50 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
          </div>
        )
      })}
    </div>
  )
}
