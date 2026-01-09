"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/plus-minus-accordion"

const faqItems = [
  {
    id: "1",
    title: "¿Cuánto tiempo toma ver resultados?",
    content:
      "En las campañas pagas (publicidad) típicamente comenzamos a generar consultas en el primer mes. Para estrategias orgánicas como SEO y branding personal, es normal ver resultados consolidados entre 3 a 6 meses, ya que construimos una presencia sólida y sostenible. Sin embargo, verás algunas victorias tempranas mientras trabajamos en el crecimiento a largo plazo.",
  },
  {
    id: "2",
    title: "¿Necesito estar grabando contenido todo el tiempo?",
    content:
      "No necesariamente. Nosotros te ayudamos a planificar y producir contenido estratégico sin requerir demasiado de tu tiempo. Si puedes aparecer en algunos videos o fotos es ideal para tu marca personal, pero te guiaremos en cómo hacerlo de forma eficiente. Nuestro objetivo es maximizar el impacto con el mínimo esfuerzo de tu parte.",
  },
  {
    id: "3",
    title: "¿Cuánto cuesta trabajar con Active Marketing?",
    content:
      "El costo depende del alcance de la estrategia que necesites. Tras la consulta gratuita te entregaremos una propuesta a medida. Lo importante es que lo veas como una inversión: nuestros clientes suelen recuperar y exceder su inversión al obtener nuevos pacientes. No atamos a contratos largos sin resultados; trabajamos mes a mes mostrando el valor generado.",
  },
  {
    id: "4",
    title: "¿Puedo manejar mis redes sociales mientras ustedes trabajan en mi marketing?",
    content:
      "Por supuesto. Nuestro trabajo suma y coordina con lo que ya haces. Si actualmente manejas tus redes, podemos trabajar en conjunto para potenciar tus contenidos y alinearlos con la estrategia global, sin quitarte autonomía. Te daremos recomendaciones para mejorar lo que ya estás haciendo.",
  },
  {
    id: "5",
    title: "¿Cómo empiezo a trabajar con Active Marketing?",
    content:
      "Simplemente agenda tu consulta gratuita a través del formulario o WhatsApp. En esa llamada inicial entenderemos lo que necesitas y te propondremos la mejor estrategia. No tienes que preparar nada especial para la reunión, solo tener claridad en tus objetivos (ej. 'quiero más pacientes en X procedimiento'). ¡Nosotros nos encargamos del resto!",
  },
]

export default function FAQSection() {
  return (
    <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
      <div className="inline-flex items-center justify-center px-4 py-1 bg-gray-100 rounded-full mb-4">
        <span className="text-sm font-medium text-gray-700">Preguntas Frecuentes</span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">Preguntas Frecuentes</h2>
      <p className="text-lg text-gray-600 mb-8">Resolvemos tus dudas sobre nuestros servicios de marketing médico</p>

      <div className="bg-white p-6 rounded-lg shadow-sm w-full">
        <Accordion type="single" collapsible className="w-full" defaultValue="1">
          {faqItems.map((item) => (
            <AccordionItem value={item.id} key={item.id} className="py-2 border-b border-gray-200 last:border-0">
              <AccordionTrigger className="text-lg font-medium text-left">{item.title}</AccordionTrigger>
              <AccordionContent className="text-gray-600 text-left">{item.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}
