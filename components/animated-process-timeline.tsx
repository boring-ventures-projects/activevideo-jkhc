"use client"

import { Timeline } from "@/components/ui/timeline"
import { Check, Calendar, BarChart3, LineChart } from "lucide-react"

export default function AnimatedProcessTimeline() {
  const processData = [
    {
      title: "Paso 1",
      content: (
        <div>
          <h4 className="text-xl font-bold mb-3 text-gray-900">Agenda una Consulta Gratuita</h4>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Agenda una llamada gratuita con nuestro equipo para conocer tu situación actual y metas, y te mostraremos
            cómo podemos ayudarte a crecer.
          </p>
          <div className="flex items-center gap-2 text-primary">
            <Calendar className="h-5 w-5" />
            <span className="font-medium">30 minutos de consultoría sin costo</span>
          </div>
        </div>
      ),
    },
    {
      title: "Paso 2",
      content: (
        <div>
          <h4 className="text-xl font-bold mb-3 text-gray-900">Análisis y Estrategia Personalizada</h4>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Analizamos tu clínica y competencia en detalle, y diseñamos un plan de acción 100% personalizado enfocado en
            atraer más pacientes ideales a tu consulta.
          </p>
          <div className="mb-4">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-sm">
              <Check className="h-4 w-4 text-primary" /> Análisis de competencia
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-sm">
              <Check className="h-4 w-4 text-primary" /> Evaluación de presencia digital
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-sm">
              <Check className="h-4 w-4 text-primary" /> Identificación de oportunidades
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Paso 3",
      content: (
        <div>
          <h4 className="text-xl font-bold mb-3 text-gray-900">Implementación de la Estrategia</h4>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Nos encargamos de poner en marcha la estrategia: optimizamos tu visibilidad en Google, lanzamos tus campañas
            publicitarias y mejoramos tu marca online.
          </p>
          <div className="mb-4">
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-sm">
              <Check className="h-4 w-4 text-primary" /> Optimización SEO para médicos
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-sm">
              <Check className="h-4 w-4 text-primary" /> Campañas de publicidad segmentadas
            </div>
            <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-sm">
              <Check className="h-4 w-4 text-primary" /> Desarrollo de contenido especializado
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Paso 4",
      content: (
        <div>
          <h4 className="text-xl font-bold mb-3 text-gray-900">Resultados y Optimización Continua</h4>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-4">
            Te acompañamos de forma continua: monitoreamos las campañas, te enviamos reportes claros y afinamos la
            estrategia cada mes para asegurar un crecimiento sostenido.
          </p>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex flex-col items-center">
              <BarChart3 className="h-8 w-8 text-primary mb-1" />
              <span className="text-xs text-gray-600">Análisis mensual</span>
            </div>
            <div className="flex flex-col items-center">
              <LineChart className="h-8 w-8 text-primary mb-1" />
              <span className="text-xs text-gray-600">Crecimiento continuo</span>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return <Timeline data={processData} />
}
