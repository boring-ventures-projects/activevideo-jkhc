"use client"

import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { MoveRight, PhoneCall } from "lucide-react"

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0)
  const titles = useMemo(() => ["resultados", "marketing", "efectivos", "especialistas"], [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0)
      } else {
        setTitleNumber(titleNumber + 1)
      }
    }, 2000)
    return () => clearTimeout(timeoutId)
  }, [titleNumber, titles])

  return (
    <div className="w-full pt-12 sm:pt-16">
      <div className="container mx-auto">
        <div className="flex gap-6 py-12 lg:py-20 items-center justify-center flex-col">
          <div>
            <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-medium">
              Agencia de marketing médico <MoveRight className="w-4 h-4" />
            </div>
          </div>
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-2xl tracking-tighter text-center">
              <span className="text-gray-900 font-coolvetica">Somos Active</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-semibold text-primary"
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{
                      type: "spring",
                      stiffness: 50,
                      // Reducir la intensidad de la animación para mejorar el rendimiento
                      damping: 12,
                      mass: 0.8,
                    }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? 200 : 200,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl text-center">
              No solo te damos presencia en redes; creamos estrategias digitales que generan confianza, autoridad y
              pacientes recurrentes para tu consulta médica.
            </p>
          </div>
          <div className="flex flex-row">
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
      </div>
    </div>
  )
}

export { Hero }
