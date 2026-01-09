// lib/facebook-pixel.ts

// Declaración de tipos para el objeto fbq global
declare global {
  interface Window {
    fbq: any
  }
}

// Función para inicializar el Pixel de Facebook
export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || "TU_PIXEL_ID"

// Función para rastrear un evento de PageView
export const pageview = () => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "PageView")
  }
}

// Función para rastrear eventos personalizados
export const event = (name: string, options = {}) => {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", name, options)
  }
}

// Eventos comunes predefinidos
export const trackLead = (value?: number, currency?: string) => {
  event("Lead", { value, currency })
}

export const trackContact = () => {
  event("Contact")
}

export const trackCompleteRegistration = () => {
  event("CompleteRegistration")
}

export const trackFormSubmit = (formName: string) => {
  event("SubmitForm", { form_name: formName })
}
