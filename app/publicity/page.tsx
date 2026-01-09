import type { Metadata } from "next"
import Script from "next/script"
import Image from "next/image"
import { Facebook, Instagram, Phone } from "lucide-react"
import { Footer } from "@/components/ui/footer"

export const metadata: Metadata = {
  title: "Publicidad - Active Marketing",
  description: "Conoce nuestros servicios de marketing médico a través de este video informativo.",
}

export default function PublicityPage() {
  return (
    <>
      {/* VTURB Performance Script */}
      <Script
        id="vturb-performance"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `!function(i,n){i._plt=i._plt||(n&&n.timeOrigin?n.timeOrigin+n.now():Date.now())}(window,performance);`
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <a href="/" className="hover:opacity-80 transition-opacity">
                <img 
                  src="/images/active-marketing-logo.png" 
                  alt="Active Marketing Logo" 
                  className="h-16 sm:h-20 w-auto"
                />
              </a>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Descubre Active Marketing
            </h1>
            <h2 className="mt-4 text-xl font-semibold text-black sm:text-2xl leading-tight">
              EN 90 DÍAS O MENOS, EL MÉTODO ACTIVE TE CONECTA CON TUS PACIENTES IDEALES Y TE AYUDAN A MULTIPLICAR TUS INGRESOS MÉDICOS
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Conoce cómo podemos ayudarte a hacer crecer tu práctica médica
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            <div className="aspect-video w-full">
              <vturb-smartplayer 
                id="vid-689b747b579492990994ba12" 
                style={{
                  display: 'block',
                  margin: '0 auto',
                  width: '100%'
                }}
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              ¿Listo para transformar tu práctica médica? 
              <a 
                href="https://calendly.com/activemarketingagency/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 text-blue-600 hover:text-blue-800 font-semibold"
              >
                Contáctanos ahora
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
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
          { href: "/#servicios", label: "Servicios" },
          { href: "/#testimonios", label: "Testimonios" },
          { href: "/#proceso", label: "Proceso" },
          { href: "/#faq", label: "FAQ" },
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

      {/* VTURB Player Script */}
      <Script
        src="https://scripts.converteai.net/20498e21-bb09-4d9a-aacf-2063f9e0a927/players/689b747b579492990994ba12/v4/player.js"
        strategy="afterInteractive"
        async
      />
    </>
  )
}
