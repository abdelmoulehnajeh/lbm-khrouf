import { CheckCircle, Users, Award, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PresentationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <section className="relative py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Qui Sommes-Nous?</h1>
          <p className="text-lg md:text-xl opacity-90 text-blue-100">
            Découvrez l&apos;histoire et les valeurs de LBM Khrouf
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Notre Histoire</h2>
              <p className="text-lg text-blue-100 mb-4 leading-relaxed">
                LBM Khrouf est un laboratoire d&apos;analyses médicales moderne fondé avec la mission de fournir des
                services de qualité supérieure à nos patients et prescripteurs.
              </p>
              <p className="text-lg text-blue-100 mb-4 leading-relaxed">
                Avec une équipe de professionnels expérimentés et des équipements de pointe, nous nous engageons à
                offrir des résultats précis et fiables dans les meilleurs délais.
              </p>
              <p className="text-lg text-blue-100 leading-relaxed">
                Notre accréditation ISO 15189 depuis octobre 2018 témoigne de notre engagement envers l&apos;excellence
                et la qualité.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Award className="w-8 h-8 text-cyan-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-white mb-2">Accréditation ISO 15189</h3>
                    <p className="text-slate-300">Depuis octobre 2018</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Users className="w-8 h-8 text-emerald-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-white mb-2">Équipe Professionnelle</h3>
                    <p className="text-slate-300">Experts en analyses médicales</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Zap className="w-8 h-8 text-cyan-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-white mb-2">Technologie Moderne</h3>
                    <p className="text-slate-300">Équipements de dernière génération</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Nos Valeurs</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Qualité",
                description: "Excellence dans chaque analyse et service",
                icon: "✓",
              },
              {
                title: "Fiabilité",
                description: "Résultats précis et reproductibles",
                icon: "🎯",
              },
              {
                title: "Confidentialité",
                description: "Protection totale de vos données",
                icon: "🔒",
              },
              {
                title: "Accessibilité",
                description: "Services disponibles pour tous",
                icon: "🤝",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 text-center hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-slate-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Nos Services Principaux</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Analyses Médicales Complètes",
                description: "Gamme complète d'analyses biologiques et biochimiques",
                features: ["Biochimie", "Hématologie", "Immunologie", "Microbiologie"],
              },
              {
                title: "Prélèvements à Domicile",
                description: "Service de prélèvement à votre domicile ou lieu de travail",
                features: ["Confortable", "Rapide", "Hygiénique", "Professionnel"],
              },
              {
                title: "Examens Urgents",
                description: "Résultats rapides pour les analyses urgentes",
                features: ["24h/24", "Résultats rapides", "Fiable", "Accessible"],
              },
              {
                title: "Consultation Médicale",
                description: "Consultation avec nos spécialistes",
                features: ["Expertise", "Conseil", "Suivi", "Personnalisé"],
              },
            ].map((service, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-300 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-t border-white/10">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Prêt à Nous Faire Confiance?</h2>
          <p className="text-lg mb-8 opacity-90 text-blue-100 max-w-2xl mx-auto">
            Contactez-nous pour en savoir plus sur nos services ou pour prendre rendez-vous
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100" asChild>
            <Link href="/laboratoire">Nous Contacter</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
