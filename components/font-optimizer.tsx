"use client"

import { useEffect } from "react"

export default function FontOptimizer() {
  useEffect(() => {
    // Check if the browser supports the Font Loading API
    if ("fonts" in document) {
      // Preload critical fonts
      Promise.all([
        (document as any).fonts.load("1em Coolvetica"),
        (document as any).fonts.load("bold 1em Inter"),
        (document as any).fonts.load("1em Inter"),
      ])
        .then(() => {
          // Add a class to the document when fonts are loaded
          document.documentElement.classList.add("fonts-loaded")
        })
        .catch((err) => {
          console.error("Font loading failed:", err)
        })
    }

    // Add font-display: swap to all font faces
    const style = document.createElement("style")
    style.textContent = `
      @font-face {
        font-display: swap !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  return null
}
