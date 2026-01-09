// lib/meta-pixel.ts

// Declaración de tipos para el objeto fbq global
declare global {
  interface Window {
    fbq: any
  }
}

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

// Función para configurar listeners de eventos en el formulario
export const setupFormTracking = () => {
  if (typeof window !== "undefined") {
    // Esperar a que el DOM esté completamente cargado
    document.addEventListener("DOMContentLoaded", () => {
      // Buscar el formulario de diagnóstico estratégico
      const strategicForm = document.querySelector("form")

      if (strategicForm) {
        strategicForm.addEventListener("submit", () => {
          // Rastrear el evento de envío de formulario
          event("Lead")
          event("SubmitForm", { form_name: "strategic-diagnosis-form" })
        })
      }
    })
  }
}
