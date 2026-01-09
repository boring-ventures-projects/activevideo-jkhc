"use client"

import { useEffect } from "react"
import { setupFormTracking } from "@/lib/meta-pixel"

export default function PixelInitializer() {
  useEffect(() => {
    // Configurar el seguimiento del formulario
    setupFormTracking()
  }, [])

  // Este componente no renderiza nada visible
  return null
}
