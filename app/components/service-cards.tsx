"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Flag as Flask, Microscope, FileText, Clock } from "lucide-react"

export default function ServiceCards() {
  const services = [
    {
      icon: Flask,
      title: "Analyses Médicales",
      description: "Large gamme d'analyses médicales avec des résultats précis",
    },
    {
      icon: Microscope,
      title: "Examens Spécialisés",
      description: "Examens spécialisés avec équipements de pointe",
    },
    {
      icon: FileText,
      title: "Résultats En Ligne",
      description: "Accès sécurisé à vos résultats d'analyses",
    },
    {
      icon: Clock,
      title: "Service Urgent",
      description: "Service d'urgence disponible 24h/24",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card className="group hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="mb-4 rounded-full w-12 h-12 bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.description}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
