'use client'

import { motion } from 'framer-motion'
import { RefreshCw } from 'lucide-react'

export default function NewsTicker() {
  const news = [
    "Nouvelle accréditation ISO15189",
    "Horaires étendus pendant les fêtes",
    "Nouveau service d'analyses rapides",
    "Mise à jour du catalogue d'examens"
  ]

  return (
    <div className="bg-primary/5 border-y border-primary/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center py-3 overflow-hidden">
          <div className="flex items-center text-primary font-medium mr-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Actualités
          </div>
          <div className="flex-1 overflow-hidden">
            <motion.div
              animate={{
                x: [0, -1000],
              }}
              transition={{
                x: {
                  duration: 20,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "linear",
                },
              }}
              className="flex space-x-8 whitespace-nowrap"
            >
              {news.map((item, index) => (
                <span key={index} className="text-gray-600">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
