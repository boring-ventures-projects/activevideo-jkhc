import { Search, Palette, Award, Megaphone, Zap, BarChart } from "lucide-react"
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"

const services = [
  {
    Icon: Search,
    name: "Posicionamiento SEO Médico",
    description:
      "Te posicionamos en los primeros lugares de búsqueda para que pacientes que buscan un especialista te encuentren fácilmente y agenden contigo.",
    href: "https://calendly.com/activemarketingagency/30min",
    cta: "Saber más",
    background: <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 opacity-50"></div>,
    className: "lg:row-start-1 lg:row-end-3 lg:col-start-1 lg:col-end-2",
  },
  {
    Icon: Palette,
    name: "Diseño Estratégico",
    description:
      "Diseño gráfico y de redes con enfoque médico: creamos publicaciones, anuncios y materiales visuales profesionales que transmiten confianza desde el primer vistazo.",
    href: "https://calendly.com/activemarketingagency/30min",
    cta: "Saber más",
    background: <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-purple-100 opacity-50"></div>,
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2",
  },
  {
    Icon: Award,
    name: "Branding Médico Premium",
    description:
      "Te ayudamos a construir tu marca personal como médico experto. Destacamos tus logros y generamos contenido de valor para que te reconozcan como referente en tu especialidad.",
    href: "https://calendly.com/activemarketingagency/30min",
    cta: "Saber más",
    background: <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100 opacity-50"></div>,
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-3",
  },
  {
    Icon: Megaphone,
    name: "Publicidad Efectiva",
    description:
      "Gestionamos tus campañas de Facebook/Instagram Ads enfocadas en atraer pacientes con necesidad real de tus servicios, optimizando cada sol invertido para lograr el máximo retorno.",
    href: "https://calendly.com/activemarketingagency/30min",
    cta: "Saber más",
    background: <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-yellow-100 opacity-50"></div>,
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-4",
  },
  {
    Icon: Zap,
    name: "Automatización de Marketing",
    description:
      "Implementamos sistemas automatizados para seguimiento de pacientes, recordatorios de citas y campañas de fidelización que mantienen tu agenda llena.",
    href: "https://calendly.com/activemarketingagency/30min",
    cta: "Saber más",
    background: <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-red-100 opacity-50"></div>,
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
  },
  {
    Icon: BarChart,
    name: "Análisis de Resultados",
    description:
      "Medimos y analizamos cada aspecto de tu estrategia digital para optimizar constantemente y asegurar que cada inversión genere el máximo retorno posible.",
    href: "https://calendly.com/activemarketingagency/30min",
    cta: "Saber más",
    background: <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-cyan-100 opacity-50"></div>,
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-3 lg:row-end-4",
  },
]

export default function ServicesBento() {
  return (
    <BentoGrid className="lg:grid-rows-3">
      {services.map((service) => (
        <BentoCard key={service.name} {...service} />
      ))}
    </BentoGrid>
  )
}
