"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Menu, Briefcase, Users, HelpCircle, Facebook, Instagram, Phone } from "lucide-react"
import StatCard from "@/components/stat-card"
import LogoScroller from "@/components/logo-scroller"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Hero } from "@/components/ui/animated-hero"
import DifferentiatorCard from "@/components/differentiator-card"
import { NavBar } from "@/components/ui/tubelight-navbar"
import { Footer } from "@/components/ui/footer"

import TestimonialsSection from "@/components/testimonials-section"
import ServicesGrid from "@/components/services-grid"
import ProcessScrollTimeline from "@/components/process-scroll-timeline"
import StrategicDiagnosisForm from "@/components/strategic-diagnosis-form"
import FAQSection from "@/components/faq-section"
import VideoSection from "@/components/video-section"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const statsRef = useRef(null)
  const servicesRef = useRef(null)
  const testimonialsRef = useRef(null)
  const processRef = useRef(null)
  const differentiatorRef = useRef(null)
  const ctaRef = useRef(null)
  const faqRef = useRef(null)
  const videoRef = useRef(null)

  // Navigation items for the tubelight navbar
  const navItems = [
    { name: "Inicio", url: "#", icon: Menu },
    { name: "Servicios", url: "#servicios", icon: Briefcase },
    { name: "Testimonios", url: "#testimonios", icon: Users },
    { name: "FAQ", url: "#faq", icon: HelpCircle },
  ]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Video section animation
    gsap.fromTo(
      videoRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: videoRef.current,
          start: "top 80%",
        },
      },
    )

    // Stats animation
    gsap.fromTo(
      statsRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
        },
      },
    )

    // Services animation
    gsap.fromTo(
      servicesRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: servicesRef.current,
          start: "top 80%",
        },
      },
    )

    // Testimonials animation
    gsap.fromTo(
      testimonialsRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: testimonialsRef.current,
          start: "top 80%",
        },
      },
    )

    // Differentiator animation
    gsap.fromTo(
      differentiatorRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: differentiatorRef.current,
          start: "top 80%",
        },
      },
    )

    // CTA animation
    gsap.fromTo(
      ctaRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
        },
      },
    )

    // FAQ animation
    gsap.fromTo(
      faqRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: faqRef.current,
          start: "top 80%",
        },
      },
    )

    // Differentiator cards staggered animation
    gsap.fromTo(
      ".differentiator-card",
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".differentiator-card",
          start: "top 85%",
        },
      },
    )

    return () => {
      // Clean up ScrollTrigger instances
      if (ScrollTrigger) {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      }
    }
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center bg-white">
      {/* Navbar */}
      <NavBar items={navItems} />

      {/* Añadir un espacio para compensar el navbar fijo */}
      <div className="pt-8"></div>

      {/* Hero Section - Critical path, not lazy loaded */}
      <Hero />

      {/* Video Section - Added between Hero and Stats */}
      <div ref={videoRef} className="mt-0">
        <VideoSection />
      </div>

      {/* Stats Section */}
      <section ref={statsRef} className="w-full py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard value="+Bs.200k" label="Ingresos generados para médicos" icon="dollar" />
            <StatCard value="350+" label="Nuevos pacientes captados" icon="users" />
            <StatCard value="5+" label="Años de experiencia" icon="calendar" />
            <StatCard value="2" label="Países con presencia" icon="globe" />
          </div>
        </div>
      </section>

      {/* Logo Scroller - Restaurado en su ubicación original */}
      <section className="w-full py-6 sm:py-8 md:py-12 bg-white border-t border-b border-gray-100">
        <div className="container px-2 sm:px-4 md:px-6">
          <h3 className="text-center text-sm sm:text-base md:text-lg font-medium text-gray-600 mb-3 sm:mb-4 md:mb-6">
            Confíaron en nosotros
          </h3>
          <LogoScroller />
        </div>
      </section>

      {/* Services Section - Updated with brand colors */}
      <section id="servicios" ref={servicesRef} className="w-full py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-gray-100 rounded-full mb-6">
              <span className="text-sm font-semibold text-gray-700">Servicios Especializados</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
              Servicios de Marketing para el
              <span className="block text-green-500">Área Médica</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Soluciones integrales diseñadas específicamente para profesionales de la salud que buscan
              <span className="font-semibold text-gray-800"> atraer pacientes de calidad</span> y
              <span className="font-semibold text-gray-800"> hacer crecer su consulta</span>
            </p>
          </div>

          <ServicesGrid />

          {/* Call to Action with black background */}
          <div className="text-center mt-16">
            <div className="bg-black rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">¿Listo para transformar tu consulta médica?</h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Combina varios servicios y obtén resultados exponenciales. Nuestros paquetes integrales están diseñados
                para maximizar tu crecimiento.
              </p>
              <a
                href="https://calendly.com/activemarketingagency/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white font-semibold px-8 py-3 rounded-xl hover:bg-green-600 transition-colors duration-300 shadow-lg hover:shadow-xl inline-block"
              >
                Agendar consulta gratuita
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" ref={testimonialsRef} className="w-full py-24 bg-gray-50">
        <div className="container">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center px-4 py-1 bg-gray-200 rounded-full mb-4">
              <span className="text-sm font-medium text-gray-700">Testimonios Verificados</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">Testimonios de Médicos como Tú</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Descubre cómo hemos ayudado a otros profesionales de la salud a crecer su consulta
            </p>
          </div>

          <TestimonialsSection />
        </div>
      </section>

      {/* Process Section with Scroll Timeline */}
      <section id="proceso">
        <ProcessScrollTimeline />
      </section>

      {/* Differentiators Section with Glowing Effect */}
      <section ref={differentiatorRef} className="w-full py-24 bg-black">
        <div className="container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-1 bg-zinc-800 rounded-full mb-4">
              <span className="text-sm font-medium text-zinc-300">Nuestra Diferencia</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4 text-white">¿Qué nos hace diferentes?</h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Razones por las que médicos como tú confían en Active Marketing
            </p>
          </div>

          <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-2 lg:gap-6">
            <DifferentiatorCard
              area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/7]"
              title="Especialistas en Marketing Médico"
              description="Conocemos a tus pacientes: no usamos fórmulas genéricas, sino tácticas probadas en el rubro médico."
              icon="heart"
            />
            <DifferentiatorCard
              area="md:[grid-area:1/7/2/13] xl:[grid-area:1/7/2/13]"
              title="Estrategias 100% Personalizadas"
              description="Nada de paquetes estándar. Cada médico y especialidad es distinta; por eso creamos una estrategia adaptada a tus objetivos."
              icon="package"
            />
            <DifferentiatorCard
              area="md:[grid-area:2/1/3/7] xl:[grid-area:2/1/3/7]"
              title="Acompañamiento Continuo"
              description="No te dejamos solo tras lanzar la campaña. Monitoreamos continuamente y estamos disponibles para ajustar cualquier aspecto."
              icon="bell"
            />
            <DifferentiatorCard
              area="md:[grid-area:2/7/3/13] xl:[grid-area:2/7/3/13]"
              title="Enfoque en ROI y Resultados Medibles"
              description="Nos importan los resultados: te mostraremos reportes de cuántos pacientes nuevos ganaste y cómo mejora tu inversión mes a mes."
              icon="barChart"
            />
          </ul>
        </div>
      </section>

      {/* Strategic Diagnosis Form - Replaces SparklesCTA */}
      <div ref={ctaRef}>
        <StrategicDiagnosisForm />
      </div>

      {/* FAQ Section as a separate section */}
      <section id="faq" ref={faqRef} className="w-full py-16 bg-gray-50">
        <div className="container">
          <FAQSection />
        </div>
      </section>

      {/* New Footer Component with FlickeringGrid */}
      <Footer
        logo={
          <Image
            src="/images/active-marketing-logo.png"
            alt="Active Marketing Logo"
            width={40}
            height={40}
            className="h-10 w-auto"
            priority={false}
          />
        }
        brandName="Active Marketing"
        socialLinks={[
          {
            icon: <Facebook className="h-5 w-5" />,
            href: "https://www.facebook.com/activemarketing.bo",
            label: "Facebook",
          },
          {
            icon: <Instagram className="h-5 w-5" />,
            href: "https://www.instagram.com/activemarketing.agency/",
            label: "Instagram",
          },
          {
            icon: (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            ),
            href: "https://www.tiktok.com/@active.marketing",
            label: "TikTok",
          },
          {
            icon: <Phone className="h-5 w-5" />,
            href: "https://wa.me/59175491100?text=Vengo+de+su+pagina+web%2C+quiero+una+consulta+gratuita",
            label: "WhatsApp",
          },
        ]}
        mainLinks={[
          { href: "#servicios", label: "Servicios" },
          { href: "#testimonios", label: "Testimonios" },
          { href: "#proceso", label: "Proceso" },
          { href: "#faq", label: "FAQ" },
        ]}
        legalLinks={[
          { href: "#", label: "Política de Privacidad" },
          { href: "#", label: "Términos de Servicio" },
        ]}
        copyright={{
          text: "© 2025 Active Marketing",
          license: "Todos los derechos reservados",
        }}
      />
    </main>
  )
}
