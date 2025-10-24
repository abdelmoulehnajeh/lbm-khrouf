"use client"

import type React from "react"

import { useState } from "react"
import { Eye, EyeOff, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate login
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Connexion</h1>
            <p className="text-slate-300">Accédez à votre compte LBM Khrouf</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                Adresse Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-white/20 bg-white/10 text-white placeholder:text-slate-400"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                Mot de Passe
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border-white/20 bg-white/10 text-white placeholder:text-slate-400 pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/10" />
                <span className="text-slate-300">Se souvenir de moi</span>
              </label>
              <Link href="#" className="text-cyan-400 hover:text-cyan-300 font-medium">
                Mot de passe oublié?
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:opacity-90 text-white py-3 font-semibold"
            >
              {isLoading ? "Connexion en cours..." : "Se Connecter"}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white/10 text-slate-400">Ou</span>
            </div>
          </div>

          {/* Alternative Login */}
          <div className="space-y-3">
            <Button variant="outline" className="w-full border-white/20 bg-white/10 text-white hover:bg-white/20">
              <span className="text-xl mr-2">👤</span>
              Connexion Prescripteur
            </Button>
            <Button variant="outline" className="w-full border-white/20 bg-white/10 text-white hover:bg-white/20">
              <span className="text-xl mr-2">🏥</span>
              Connexion Établissement
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-slate-300">
            Pas encore de compte?{" "}
            <Link href="#" className="text-cyan-400 hover:text-cyan-300 font-semibold">
              S&apos;inscrire
            </Link>
          </div>

          {/* Help */}
          <div className="mt-6 p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30 text-center text-sm text-slate-300">
            <p className="mb-2">Besoin d&apos;aide?</p>
            <Link href="/laboratoire" className="text-cyan-400 hover:text-cyan-300 font-medium">
              Contactez-nous
            </Link>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
          <p className="text-sm text-slate-300 mb-4">
            Vos données sont sécurisées et protégées conformément à nos normes ISO 15189
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
            <span>🔒</span>
            <span>Connexion sécurisée</span>
          </div>
        </div>
      </div>
    </div>
  )
}
