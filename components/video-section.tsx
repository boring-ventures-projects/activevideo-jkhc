"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import dynamic from "next/dynamic"
import Image from "next/image"
import { Play } from "lucide-react"

// Importación dinámica de YouTube para evitar problemas de SSR
const YouTube = dynamic(() => import("react-youtube"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  ),
})

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showThumbnail, setShowThumbnail] = useState(true)

  // ID de YouTube - Reemplaza con tu ID de video
  const videoId = "VTe_mCqMcOU" // ID del video de Active Marketing Agency

  const handlePlay = () => {
    setIsPlaying(true)
    setShowThumbnail(false)
  }

  return (
    <section className="w-full pt-8 pb-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-4"
        >
          <div className="inline-flex items-center justify-center px-4 py-1 bg-gray-100 rounded-full mb-4">
            <span className="text-sm font-medium text-gray-700">Descubre Cómo Trabajamos</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">Marketing Médico que Genera Resultados</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mira cómo ayudamos a los profesionales de la salud a atraer pacientes ideales y posicionarse como referentes
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-xl overflow-hidden shadow-lg aspect-video">
            {showThumbnail ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/images/video-thumbnail-new.png"
                  alt="Video thumbnail - Activa el sonido"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                  loading="eager"
                  priority={true}
                />
                <button
                  onClick={handlePlay}
                  className="absolute z-10 flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white hover:bg-primary-dark transition-colors"
                >
                  <Play className="h-8 w-8" />
                </button>
                <div className="absolute inset-0 bg-black/20" />
              </div>
            ) : null}

            {isPlaying && (
              <div className={`w-full h-full ${showThumbnail ? "hidden" : "block"}`}>
                <YouTube
                  videoId={videoId}
                  opts={{
                    height: "100%",
                    width: "100%",
                    playerVars: {
                      autoplay: 1,
                      modestbranding: 1,
                      rel: 0,
                    },
                  }}
                  className="w-full aspect-video"
                  onReady={(event) => {
                    // Optimización: establecer calidad automática para adaptarse a la conexión
                    event.target.setPlaybackQuality("auto")
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
