"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Check } from "lucide-react"
import { z } from "zod"

// Form validation schema
const formSchema = z.object({
  name: z.string().min(3, { message: "El nombre debe tener al menos 3 caracteres" }),
  specialty: z.string().min(1, { message: "Por favor selecciona una especialidad" }),
  email: z.string().email({ message: "Por favor ingresa un email válido" }),
  phone: z.string().min(6, { message: "Por favor ingresa un número de teléfono válido" }),
  message: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: "",
    specialty: "",
    email: "",
    phone: "",
    message: "",
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  const validateField = (name: keyof FormData, value: string) => {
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

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, specialty: value }))
    validateField("specialty", value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields
    let isValid = true
    Object.entries(formData).forEach(([key, value]) => {
      if (key !== "message") {
        // message is optional
        if (!validateField(key as keyof FormData, value as string)) {
          isValid = false
        }
      }
    })

    if (!isValid) return

    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1500)
  }

  if (isSubmitted) {
    return (
      <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
        <div className="flex items-center">
          <div className="flex-shrink-0 bg-green-100 rounded-full p-2">
            <Check className="h-5 w-5 text-green-600" />
          </div>
          <div className="ml-3">
            <h3 className="text-lg font-medium text-green-800">¡Gracias por contactarnos!</h3>
            <p className="mt-2 text-sm text-green-700">
              Hemos recibido tu mensaje. Nuestro equipo te contactará en menos de 24 horas para agendar tu consulta
              gratuita.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-4">
              Enviar otro mensaje
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Nombre completo</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Dr. Juan Pérez"
          required
          className="rounded-md"
        />
        {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="specialty">Especialidad</Label>
        <Select required value={formData.specialty} onValueChange={handleSelectChange}>
          <SelectTrigger className="rounded-md">
            <SelectValue placeholder="Selecciona tu especialidad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="general">Medicina General</SelectItem>
            <SelectItem value="dermatology">Dermatología</SelectItem>
            <SelectItem value="plastic-surgery">Cirugía Plástica</SelectItem>
            <SelectItem value="dentistry">Odontología</SelectItem>
            <SelectItem value="ophthalmology">Oftalmología</SelectItem>
            <SelectItem value="cardiology">Cardiología</SelectItem>
            <SelectItem value="other">Otra especialidad</SelectItem>
          </SelectContent>
        </Select>
        {errors.specialty && <p className="text-sm text-red-500">{errors.specialty}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Correo electrónico</Label>
        <Input
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          placeholder="doctor@ejemplo.com"
          required
          className="rounded-md"
        />
        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="phone">Teléfono / WhatsApp</Label>
        <Input
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          type="tel"
          placeholder="+51 123 456 789"
          required
          className="rounded-md"
        />
        {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">¿Qué objetivo tienes para tu consulta?</Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Cuéntanos brevemente qué buscas lograr con tu marketing médico"
          rows={3}
          className="rounded-md"
        />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Enviar"}
      </Button>

      <p className="text-xs text-center text-gray-600">
        Tus datos estarán protegidos y solo se usarán para contactarte en relación a tu consulta.{" "}
        <a href="#" className="underline hover:text-primary">
          Política de privacidad
        </a>
      </p>
    </form>
  )
}
