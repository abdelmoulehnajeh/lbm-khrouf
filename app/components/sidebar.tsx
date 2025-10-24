'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Info, FlaskRoundIcon as Flask, Building2, Newspaper, FileText, Menu, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { icon: Home, label: 'Accueil', href: '/' },
    { icon: Info, label: 'Présentation', href: '/presentation' },
    { icon: Flask, label: 'Examens', href: '/examens' },
    { icon: Building2, label: 'Notre laboratoire', href: '/laboratoire' },
    { icon: Newspaper, label: 'Actualités', href: '/actualites' },
    { icon: FileText, label: 'Documents', href: '/documents' },
  ]

  return (
    <>
      {/* Toggle Button - Always visible */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 bg-white shadow-md hover:bg-gray-100"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Sidebar */}
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-40 flex flex-col"
            >
              <div className="p-4 border-b border-gray-200 mt-16">
                <Image
                  src="/placeholder.svg"
                  alt="Logo"
                  width={150}
                  height={150}
                  className="mx-auto"
                />
              </div>
              
              <nav className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-2">
                  {menuItems.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link href={item.href}>
                        <Button
                          variant="ghost"
                          className="w-full justify-start font-medium"
                          onClick={() => setIsOpen(false)}
                        >
                          <item.icon className="mr-3 h-5 w-5" />
                          {item.label}
                        </Button>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="p-4 border-t border-gray-200">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                >
                  Fermer
                </Button>
              </div>
            </motion.aside>

            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
              onClick={() => setIsOpen(false)}
            />
          </>
        )}
      </AnimatePresence>
    </>
  )
}
