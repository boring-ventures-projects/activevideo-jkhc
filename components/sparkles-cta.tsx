"use client"
import { PhoneCall } from "lucide-react"
import { SparklesCore } from "@/components/ui/sparkles"

export function SparklesCTA() {
  return (
    <section className="w-full py-24 relative overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={70}
          className="w-full h-full"
          particleColor="#00D449"
          speed={0.8}
        />
      </div>

      <div className="container text-center relative z-10">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-6 text-gray-900">
          ¿Listo para atraer pacientes ideales a tu consulta?
        </h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto text-gray-700">
          Agenda ahora tu consulta gratuita y descubre cómo podemos ayudarte a crecer tu práctica médica
        </p>
        <div className="flex justify-center">
          <a
            href="https://calendly.com/activemarketingagency/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-8 py-2 rounded-md text-sm font-medium bg-primary text-white hover:bg-primary-dark transition-colors"
          >
            Consulta gratuita <PhoneCall className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
