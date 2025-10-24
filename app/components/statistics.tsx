'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from "@/components/ui/card"

export default function StatisticsSection() {
  const stats = [
    { number: "15K+", label: "Analyses par mois" },
    { number: "99%", label: "Satisfaction client" },
    { number: "24/7", label: "Service disponible" },
    { number: "50+", label: "Types d'examens" }
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
