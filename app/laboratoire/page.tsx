import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function LaboratoirePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <section className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md border-b border-cyan-500/20 text-white py-16">
          <div className="container-custom">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Notre Laboratoire
            </h1>
            <p className="text-xl opacity-90">Découvrez nos installations et notre équipe</p>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {[
                {
                  icon: MapPin,
                  title: "Adresse",
                  content: "Sfax, Tunisie",
                },
                {
                  icon: Phone,
                  title: "Téléphone",
                  content: "+216 XX XXX XXX",
                },
                {
                  icon: Mail,
                  title: "Email",
                  content: "contact@lbmkhrouf.tn",
                },
                {
                  icon: Clock,
                  title: "Horaires",
                  content: "Lun-Sam: 7h-18h",
                },
              ].map((info, i) => {
                const Icon = info.icon
                return (
                  <div
                    key={i}
                    className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-cyan-500/30 text-center hover:bg-white/20 hover:border-cyan-400/50 transition-all duration-300"
                  >
                    <Icon className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
                    <h3 className="font-bold text-white mb-2">{info.title}</h3>
                    <p className="text-slate-300">{info.content}</p>
                  </div>
                )
              })}
            </div>

            {/* Map Placeholder */}
            <div className="bg-white/5 backdrop-blur-md rounded-xl h-96 mb-16 flex items-center justify-center border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                <p className="text-slate-300">Carte interactive - Sfax, Tunisie</p>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section className="py-16">
          <div className="container-custom">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">Nos Installations</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Laboratoire Moderne",
                  description: "Équipements de dernière génération pour des analyses précises et rapides",
                  features: ["Analyseurs automatisés", "Technologie PCR", "Équipements ISO 15189"],
                },
                {
                  title: "Salle de Prélèvement",
                  description: "Espace confortable et hygiénique pour vos prélèvements",
                  features: ["Confortable", "Hygiénique", "Professionnel", "Discret"],
                },
                {
                  title: "Salle d&apos;Attente",
                  description: "Espace accueillant pour votre confort",
                  features: ["Climatisée", "WiFi gratuit", "Accessible", "Parking"],
                },
                {
                  title: "Bureau de Consultation",
                  description: "Consultation avec nos spécialistes",
                  features: ["Privé", "Confidentiel", "Professionnel", "Accessible"],
                },
              ].map((facility, i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-cyan-500/30 hover:bg-white/20 hover:border-cyan-400/50 transition-all duration-300"
                >
                  <h3 className="text-2xl font-bold text-white mb-3">{facility.title}</h3>
                  <p className="text-slate-300 mb-6">{facility.description}</p>
                  <ul className="space-y-2">
                    {facility.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3 text-slate-200">
                        <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16">
          <div className="container-custom">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">Notre Équipe</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Dr. Wadie Khrouf",
                  role: "Directeur Général",
                  specialty: "Biochimie Clinique",
                },
                {
                  name: "Dr. Samia Frikha",
                  role: "Responsable Qualité",
                  specialty: "Hématologie",
                },
                {
                  name: "Dr. Nader Hammami",
                  role: "Responsable Technique",
                  specialty: "Microbiologie",
                },
              ].map((member, i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-cyan-500/30 text-center hover:bg-white/20 hover:border-cyan-400/50 transition-all duration-300"
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-cyan-400 font-semibold mb-2">{member.role}</p>
                  <p className="text-slate-300">{member.specialty}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16">
          <div className="container-custom">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">Certifications & Accréditations</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "ISO 15189",
                  description: "Accréditation depuis octobre 2018",
                  icon: "🏆",
                },
                {
                  title: "Normes Internationales",
                  description: "Conformité aux standards mondiaux",
                  icon: "🌍",
                },
                {
                  title: "Qualité Garantie",
                  description: "Contrôle qualité rigoureux",
                  icon: "✓",
                },
              ].map((cert, i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-cyan-500/30 text-center hover:bg-white/20 hover:border-cyan-400/50 transition-all duration-300"
                >
                  <div className="text-5xl mb-4">{cert.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                  <p className="text-slate-300">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md border-t border-cyan-500/20 text-white">
          <div className="container-custom text-center">
            <h2 className="text-4xl font-bold mb-6">Visitez Notre Laboratoire</h2>
            <p className="text-lg mb-8 opacity-90">Nous vous accueillons du lundi au samedi</p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-blue-600"
              asChild
            >
              <Link href="/documents">Prendre Rendez-vous</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
