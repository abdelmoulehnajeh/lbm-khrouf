'use client'

import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <div className="relative h-[600px] overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-blue-400/90">
        <video
          autoPlay
          muted
          loop
          className="w-full h-full object-cover mix-blend-overlay opacity-50"
        >
          <source src="/placeholder.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight"
          >
            BIENVENUE SUR LE MANUEL DE PRÉLÈVEMENT DU LABORATOIRE KHROUF
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/90 mb-8 max-w-2xl"
          >
            ACCÉDEZ À NOTRE GUIDE DES EXAMENS ET NOS RECOMMANDATIONS DE PRÉLÈVEMENTS
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              size="lg"
              variant="secondary"
              className="text-lg backdrop-blur-md bg-white/20 hover:bg-white/30 border-white/20"
            >
              Voir la présentation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg text-white border-white/20 hover:bg-white/10"
            >
              Formulaires du laboratoire
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 to-transparent" />
    </div>
  )
}
