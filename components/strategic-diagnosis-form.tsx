"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Check, AlertTriangle, MessageCircle, Copy, Mail } from "lucide-react"
import { z } from "zod"

// Form validation schema
const formSchema = z.object({
  fullName: z.string().min(3, { message: "El nombre debe tener al menos 3 caracteres" }),
  email: z.string().email({ message: "Por favor ingresa un email válido" }),
  whatsapp: z.string().min(8, { message: "Por favor ingresa un número de WhatsApp válido" }),
  clinicName: z.string().min(3, { message: "Por favor ingresa el nombre y ciudad de la clínica" }),
  website: z.string().optional(),
  yearsOperating: z.string().min(1, { message: "Por favor selecciona una opción" }),
  monthlyPatients: z.string().min(1, { message: "Por favor selecciona una opción" }),
  services: z.string().min(5, { message: "Por favor describe los servicios que deseas posicionar" }),
  monthlyBudget: z.string().min(1, { message: "Por favor selecciona una opción" }),
  acceptance: z.boolean().refine((val) => val === true, {
    message: "Debes aceptar los términos para continuar",
  }),
})

type FormData = z.infer<typeof formSchema>

export default function StrategicDiagnosisForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [copySuccess, setCopySuccess] = useState(false)
  const [formspreeSuccess, setFormspreeSuccess] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    whatsapp: "",
    clinicName: "",
    website: "",
    yearsOperating: "",
    monthlyPatients: "",
    services: "",
    monthlyBudget: "",
    acceptance: false,
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  // 🔥 REEMPLAZA ESTA URL CON TU ENDPOINT DE FORMSPREE
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xzzgrrbo"

  const validateField = (name: keyof FormData, value: string | boolean) => {
    try {
      formSchema.shape[name].parse(value)
      setErrors((prev) => ({ ...prev, [name]: undefined }))
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors((prev) => ({ ...prev, [name]: error.errors[0].message }))
        return false
      }
      return false
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    validateField(name as keyof FormData, value)
  }

  const handleSelectChange = (name: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
    validateField(name, value)
  }

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, acceptance: checked }))
    validateField("acceptance", checked)
  }

  const getSelectDisplayValue = (value: string, type: string) => {
    const options: Record<string, Record<string, string>> = {
      yearsOperating: {
        "less-than-1": "Menos de 1 año",
        "1-to-3": "Entre 1 y 3 años",
        "more-than-3": "Más de 3 años",
      },
      monthlyPatients: {
        none: "Ninguno aún",
        "10-30": "Entre 10 y 30",
        "30-60": "Entre 30 y 60",
        "more-than-60": "Más de 60",
      },
      monthlyBudget: {
        "less-than-200": "Menos de USD $200/mes",
        "less-than-500": "Menos de USD $500/mes",
        "500-1000": "Entre USD $500 y $1.000/mes",
        "1000-2000": "Entre USD $1.000 y $2.000/mes",
        "more-than-2000": "Más de USD $2.000/mes",
      },
    }
    return options[type]?.[value] || value
  }

  // 📧 Función para enviar a Formspree
  const sendToFormspree = async () => {
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // Campos del formulario
          nombre: formData.fullName,
          email: formData.email,
          whatsapp: formData.whatsapp,
          clinica: formData.clinicName,
          website: formData.website || "No proporcionado",
          años_funcionando: getSelectDisplayValue(formData.yearsOperating, "yearsOperating"),
          pacientes_mes: getSelectDisplayValue(formData.monthlyPatients, "monthlyPatients"),
          servicios: formData.services,
          presupuesto: getSelectDisplayValue(formData.monthlyBudget, "monthlyBudget"),
          // Campos adicionales para organización
          _subject: `🧠 Nueva solicitud de diagnóstico - ${formData.fullName}`,
          _replyto: formData.email,
          _template: "table", // Formatea como tabla
        }),
      })

      if (response.ok) {
        setFormspreeSuccess(true)
        console.log("✅ Datos enviados a Formspree exitosamente")
      } else {
        console.error("❌ Error al enviar a Formspree:", response.statusText)
      }
    } catch (error) {
      console.error("❌ Error de conexión con Formspree:", error)
    }
  }

  const formatWhatsAppMessage = () => {
    const message = `🧠 *SOLICITUD DE DIAGNÓSTICO ESTRATÉGICO GRATUITO*

👤 *INFORMACIÓN PERSONAL:*
• Nombre: ${formData.fullName}
• Email: ${formData.email}
• WhatsApp: ${formData.whatsapp}

🏥 *INFORMACIÓN DE LA CLÍNICA:*
• Clínica: ${formData.clinicName}
• Sitio web/Redes: ${formData.website || "No proporcionado"}

📊 *INFORMACIÓN DEL NEGOCIO:*
• Años funcionando: ${getSelectDisplayValue(formData.yearsOperating, "yearsOperating")}
• Pacientes nuevos/mes: ${getSelectDisplayValue(formData.monthlyPatients, "monthlyPatients")}
• Servicios a posicionar: ${formData.services}
• Capacidad de inversión: ${getSelectDisplayValue(formData.monthlyBudget, "monthlyBudget")}

✅ *CONFIRMACIÓN:*
He aceptado que esta llamada es únicamente para clínicas con visión de crecimiento y entiendo que se me hará una auditoría previa.

---
*Solicitud enviada desde Active Marketing*`

    return encodeURIComponent(message)
  }

  const copyToClipboard = async () => {
    const message = formatWhatsAppMessage()
    try {
      await navigator.clipboard.writeText(decodeURIComponent(message))
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    } catch (err) {
      console.error("Error al copiar:", err)
      const textArea = document.createElement("textarea")
      textArea.value = decodeURIComponent(message)
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    }
  }

  const sendToWhatsApp = () => {
    const message = formatWhatsAppMessage()
    window.open(`https://wa.me/59175491100?text=${message}`, "_blank")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validación básica
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.whatsapp ||
      !formData.clinicName ||
      !formData.yearsOperating ||
      !formData.monthlyPatients ||
      !formData.services ||
      !formData.monthlyBudget ||
      !formData.acceptance
    ) {
      alert("Por favor completa todos los campos obligatorios")
      return
    }

    setIsSubmitting(true)

    try {
      // 📧 Enviar a Formspree primero
      await sendToFormspree()

      // Simular un pequeño delay para mejor UX
      setTimeout(() => {
        setIsSubmitting(false)
        setIsSubmitted(true)
      }, 1500)
    } catch (error) {
      console.error("Error al procesar el formulario:", error)
      setIsSubmitting(false)
      // Aún así mostrar la página de éxito para que puedan usar WhatsApp
      setIsSubmitted(true)
    }
  }

  if (isSubmitted) {
    return (
      <section className="relative w-full py-12 sm:py-16 md:py-24 bg-white">
        <div className="container relative z-10 px-2 sm:px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-green-50 p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border-l-4 border-green-500">
              <div className="flex items-center justify-center mb-4">
                <div className="flex-shrink-0 bg-green-100 rounded-full p-3">
                  <Check className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-green-800 mb-4">
                ¡Formulario Completado Exitosamente!
              </h3>

              {/* Mostrar estado de Formspree */}
              {formspreeSuccess && (
                <div className="bg-blue-100 p-3 rounded-lg mb-4">
                  <div className="flex items-center justify-center gap-2 text-blue-800">
                    <Mail className="h-5 w-5" />
                    <span className="text-sm font-medium">✅ Datos enviados por email exitosamente</span>
                  </div>
                </div>
              )}

              <p className="text-green-700 mb-6 text-sm sm:text-base">
                Ahora puedes enviar tu solicitud directamente por WhatsApp o copiar los datos para enviarlos
                manualmente.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <Button
                  onClick={sendToWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2 text-sm sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                  Enviar por WhatsApp
                </Button>
                <Button
                  onClick={copyToClipboard}
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-50 flex items-center gap-2 text-sm sm:text-base"
                >
                  <Copy className="h-4 w-4 sm:h-5 sm:w-5" />
                  {copySuccess ? "¡Copiado!" : "Copiar Datos"}
                </Button>
              </div>

              <div className="bg-green-100 p-3 sm:p-4 rounded-lg">
                <p className="text-xs sm:text-sm text-green-800 font-medium">
                  📞 Próximos pasos: Después de enviar tu mensaje, nuestro equipo te contactará en las próximas 24 horas
                  para agendar tu diagnóstico estratégico personalizado.
                </p>
              </div>

              <Button
                onClick={() => setIsSubmitted(false)}
                variant="outline"
                className="mt-6 border-gray-400 text-gray-600 hover:bg-gray-50 text-sm sm:text-base"
              >
                Llenar otro formulario
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contacto" className="relative w-full py-12 sm:py-16 md:py-24 bg-white">
      <div className="container relative z-10 px-2 sm:px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8 px-2">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
              Agenda tu diagnóstico estratégico gratuito y posiciona tu consulta como una marca médica confiable.
            </h2>

            {/* Important Notice */}
            <div className="bg-red-50 border border-red-300 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 mx-1 sm:mx-0">
              <div className="flex items-start space-x-2 sm:space-x-3">
                <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="text-left">
                  <p className="text-red-700 font-semibold mb-1 sm:mb-2 text-xs sm:text-sm md:text-base">
                    🚨 Importante:
                  </p>
                  <p className="text-red-600 text-xs sm:text-sm leading-relaxed">
                    Solo trabajamos con médicos, clínicas o consultorios con visión de crecimiento, modelo operativo
                    establecido y capacidad mínima de inversión mensual. Si no cumples con estos requisitos, no podremos
                    ayudarte.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-50 rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 shadow-lg border border-gray-200 mx-1 sm:mx-0">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-gray-800 font-medium text-sm sm:text-base">
                    Nombre completo del responsable de la clínica *
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Dr. Juan Pérez"
                    required
                    className="rounded-lg border-gray-300 bg-white text-sm sm:text-base"
                  />
                  {errors.fullName && <p className="text-xs sm:text-sm text-red-600">{errors.fullName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-800 font-medium text-sm sm:text-base">
                    Correo electrónico profesional *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="doctor@clinica.com"
                    required
                    className="rounded-lg border-gray-300 bg-white text-sm sm:text-base"
                  />
                  {errors.email && <p className="text-xs sm:text-sm text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="text-gray-800 font-medium text-sm sm:text-base">
                    Número de WhatsApp (con código de país) *
                  </Label>
                  <Input
                    id="whatsapp"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="+591 123 456 789"
                    required
                    className="rounded-lg border-gray-300 bg-white text-sm sm:text-base"
                  />
                  {errors.whatsapp && <p className="text-xs sm:text-sm text-red-600">{errors.whatsapp}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="clinicName" className="text-gray-800 font-medium text-sm sm:text-base">
                    Nombre y ciudad de la clínica o consultorio *
                  </Label>
                  <Input
                    id="clinicName"
                    name="clinicName"
                    value={formData.clinicName}
                    onChange={handleChange}
                    placeholder="Clínica Dental Sonrisa - La Paz"
                    required
                    className="rounded-lg border-gray-300 bg-white text-sm sm:text-base"
                  />
                  {errors.clinicName && <p className="text-xs sm:text-sm text-red-600">{errors.clinicName}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website" className="text-gray-800 font-medium text-sm sm:text-base">
                  Sitio web, página de Instagram o Facebook (Opcional, pero ideal)
                </Label>
                <Input
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="www.miclinica.com o @miclinica"
                  className="rounded-lg border-gray-300 bg-white text-sm sm:text-base"
                />
              </div>

              {/* Business Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                <div className="space-y-2">
                  <Label className="text-gray-800 font-medium text-sm sm:text-base">
                    ¿Cuántos años lleva funcionando tu clínica? *
                  </Label>
                  <Select
                    value={formData.yearsOperating}
                    onValueChange={(value) => handleSelectChange("yearsOperating", value)}
                  >
                    <SelectTrigger className="rounded-lg border-gray-300 bg-white text-sm sm:text-base">
                      <SelectValue placeholder="Selecciona una opción" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="less-than-1">Menos de 1 año</SelectItem>
                      <SelectItem value="1-to-3">Entre 1 y 3 años</SelectItem>
                      <SelectItem value="more-than-3">Más de 3 años</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.yearsOperating && <p className="text-xs sm:text-sm text-red-600">{errors.yearsOperating}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-800 font-medium text-sm sm:text-base">
                    ¿Cuántos pacientes nuevos atiendes al mes en promedio? *
                  </Label>
                  <Select
                    value={formData.monthlyPatients}
                    onValueChange={(value) => handleSelectChange("monthlyPatients", value)}
                  >
                    <SelectTrigger className="rounded-lg border-gray-300 bg-white text-sm sm:text-base">
                      <SelectValue placeholder="Selecciona una opción" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Ninguno aún</SelectItem>
                      <SelectItem value="10-30">Entre 10 y 30</SelectItem>
                      <SelectItem value="30-60">Entre 30 y 60</SelectItem>
                      <SelectItem value="more-than-60">Más de 60</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.monthlyPatients && (
                    <p className="text-xs sm:text-sm text-red-600">{errors.monthlyPatients}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="services" className="text-gray-800 font-medium text-sm sm:text-base">
                  ¿Qué servicios o tratamientos deseas posicionar? *
                </Label>
                <Textarea
                  id="services"
                  name="services"
                  value={formData.services}
                  onChange={handleChange}
                  placeholder="Ej.: Botox, Ortodoncia, Rinoplastía…"
                  rows={3}
                  required
                  className="rounded-lg border-gray-300 bg-white text-sm sm:text-base"
                />
                {errors.services && <p className="text-xs sm:text-sm text-red-600">{errors.services}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-gray-800 font-medium text-sm sm:text-base">
                  ¿Cuál es tu presupuesto mensual en marketing? *
                </Label>
                <Select
                  value={formData.monthlyBudget}
                  onValueChange={(value) => handleSelectChange("monthlyBudget", value)}
                >
                  <SelectTrigger className="rounded-lg border-gray-300 bg-white text-sm sm:text-base">
                    <SelectValue placeholder="Selecciona tu capacidad de inversión" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="less-than-200">Menos de USD $200/mes</SelectItem>
                    <SelectItem value="less-than-500">Menos de USD $500/mes</SelectItem>
                    <SelectItem value="500-1000">Entre USD $500 y $1.000/mes</SelectItem>
                    <SelectItem value="1000-2000">Entre USD $1.000 y $2.000/mes</SelectItem>
                    <SelectItem value="more-than-2000">Más de USD $2.000/mes</SelectItem>
                  </SelectContent>
                </Select>
                {errors.monthlyBudget && <p className="text-xs sm:text-sm text-red-600">{errors.monthlyBudget}</p>}
              </div>

              {/* Acceptance Checkbox */}
              <div className="flex items-start space-x-3 p-3 sm:p-4 bg-white rounded-lg border border-gray-200">
                <Checkbox
                  id="acceptance"
                  checked={formData.acceptance}
                  onCheckedChange={handleCheckboxChange}
                  className="mt-1"
                />
                <div className="space-y-1">
                  <Label htmlFor="acceptance" className="text-xs sm:text-sm text-gray-700 cursor-pointer">
                    Acepto que esta llamada es únicamente para clínicas con visión de crecimiento y entiendo que se me
                    hará una auditoría previa. *
                  </Label>
                  {errors.acceptance && <p className="text-xs sm:text-sm text-red-600">{errors.acceptance}</p>}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 sm:py-4 text-sm sm:text-base md:text-lg rounded-lg transition-colors duration-300"
              >
                {isSubmitting ? "Enviando datos..." : "Agendar Diagnóstico Estratégico Gratuito"}
              </Button>

              <p className="text-xs text-center text-gray-600 mt-4">
                Tus datos estarán protegidos y solo se usarán para contactarte en relación a tu diagnóstico estratégico.{" "}
                <a href="#" className="underline hover:text-green-600">
                  Política de privacidad
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
