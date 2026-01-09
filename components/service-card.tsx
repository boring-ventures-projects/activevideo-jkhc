"use client"

import { Search, Palette, Award, Megaphone, Zap, BarChart } from "lucide-react"

interface ServiceCardProps {
  title: string
  description: string
  icon: string
}

export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  const getIcon = () => {
    switch (icon) {
      case "search":
        return <Search className="h-6 w-6 text-primary" />
      case "palette":
        return <Palette className="h-6 w-6 text-primary" />
      case "award":
        return <Award className="h-6 w-6 text-primary" />
      case "megaphone":
        return <Megaphone className="h-6 w-6 text-primary" />
      case "zap":
        return <Zap className="h-6 w-6 text-primary" />
      case "barChart":
        return <BarChart className="h-6 w-6 text-primary" />
      default:
        return <Search className="h-6 w-6 text-primary" />
    }
  }

  return (
    <div className="service-card bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">{getIcon()}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
