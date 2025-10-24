'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCw, ArrowRight } from 'lucide-react'

export default function NewsSection() {
  const news = [
    { date: '10/12/2024', title: 'HEPARINEMIE', category: 'Nouveau Test' },
    { date: '10/12/2024', title: 'ACTIVITE ANTI Xa RIVAROXABAN', category: 'Mise à jour' },
    { date: '10/12/2024', title: 'TEST DE FREINAGE A LA DEXAMETHASONE', category: 'Nouveau Test' },
    { date: '20/06/2024', title: 'D DIMERES', category: 'Mise à jour' },
    { date: '28/05/2024', title: 'PROCALCITONINE', category: 'Nouveau Test' },
  ]

  return (
    <Card className="backdrop-blur-xl bg-white/70 border-white/20">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-2xl">ACTUALITÉS</CardTitle>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            MISE À JOUR
          </Button>
          <Button variant="link" size="sm">
            Tout afficher
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {news.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50/80 transition-all duration-300">
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-500">{item.date}</div>
                  <div className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">
                    {item.category}
                  </div>
                </div>
                <div className="flex items-center justify-between flex-1 ml-4">
                  <span className="font-medium">{item.title}</span>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
