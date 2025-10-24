import { Search, Beaker, Clock, Award, Zap, Microscope, Users, Shield, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Gradient Background */}
      <section className="relative overflow-hidden pt-32 pb-40">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="text-gradient">Votre Santé,</span>
              <br />
              <span className="text-white">Notre Priorité</span>
            </h1>
              <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
              Laboratoire d&apos;analyses médicales moderne avec accréditation ISO 15189. Services de prélèvement et examens
              complets pour votre bien-être.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="gradient-primary hover:opacity-90 text-white border-0" asChild>
                <Link href="/examens">Consulter nos Examens</Link>
              </Button>
              <Button size="lg" className="glass text-white hover:bg-white/20" asChild>
                <Link href="/laboratoire">En Savoir Plus</Link>
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="glass p-2">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400" />
                  <Input
                    type="search"
                    placeholder="Rechercher un examen..."
                    className="pl-12 pr-4 py-3 border-0 focus:ring-0 bg-white/5 text-white placeholder:text-gray-400"
                  />
                </div>
                <Button className="gradient-secondary hover:opacity-90 text-white px-8">Rechercher</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-20 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            <div className="glass p-8 group card-glow">
              <Zap className="w-12 h-12 text-yellow-400 mb-4 group-hover:animate-pulse" />
              <h3 className="text-xl font-bold text-white mb-2">Examens Urgents</h3>
              <p className="text-gray-300 mb-4">Creatinine, D-Dimère, Gaz du Sang, Potassium, Troponine T</p>
              <Link href="/examens" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                Voir plus →
              </Link>
            </div>

            <div className="glass p-8 group card-glow">
              <Activity className="w-12 h-12 text-emerald-400 mb-4 group-hover:animate-pulse" />
              <h3 className="text-xl font-bold text-white mb-2">À Jeun</h3>
              <p className="text-gray-300 mb-4">Acide Urique, Cholestérol, Créatinine, Glycémie, Triglycérides, Urée</p>
              <Link href="/examens" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                Voir plus →
              </Link>
            </div>

            <div className="glass p-8 group card-glow">
              <Microscope className="w-12 h-12 text-pink-400 mb-4 group-hover:animate-pulse" />
              <h3 className="text-xl font-bold text-white mb-2">Sous-traités</h3>
              <p className="text-gray-300 mb-4">Ammoniémie, Carbamazépine et autres analyses spécialisées</p>
              <Link href="/examens" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                Voir plus →
              </Link>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Beaker, label: "Examens", value: "150+", color: "from-blue-500 to-purple-500" },
              { icon: Award, label: "Accréditation", value: "ISO 15189", color: "from-emerald-400 to-cyan-500" },
              { icon: Clock, label: "Résultats", value: "24-48h", color: "from-orange-400 to-pink-500" },
              { icon: Users, label: "Patients", value: "10K+", color: "from-purple-500 to-pink-500" },
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="glass p-6 text-center group card-glow">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
                  <p className="text-gray-300">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 relative z-10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Nos Services</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Découvrez notre gamme complète de services médicaux et de prélèvement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Examens Urgents",
                description: "Résultats rapides pour les analyses urgentes",
                icon: Zap,
                color: "from-yellow-400 to-orange-500",
              },
              {
                title: "Prélèvements à Domicile",
                description: "Service de prélèvement à votre domicile",
                icon: Activity,
                color: "from-emerald-400 to-cyan-500",
              },
              {
                title: "Analyses Complètes",
                description: "Gamme complète d'analyses médicales",
                icon: Microscope,
                color: "from-blue-400 to-purple-500",
              },
              {
                title: "Consultation Médicale",
                description: "Consultation avec nos spécialistes",
                icon: Users,
                color: "from-pink-400 to-red-500",
              },
              {
                title: "Suivi Personnalisé",
                description: "Suivi médical adapté à vos besoins",
                icon: Activity,
                color: "from-purple-400 to-pink-500",
              },
              {
                title: "Confidentialité Garantie",
                description: "Respect total de votre confidentialité",
                icon: Shield,
                color: "from-cyan-400 to-blue-500",
              },
            ].map((service, i) => {
              const Icon = service.icon
              return (
                <div key={i} className="glass p-8 group card-glow hover:shadow-2xl hover:shadow-purple-500/20">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r ${service.color} rounded-xl mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-300">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 relative z-10">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Actualités</h2>
            <p className="text-lg text-gray-300">Dernières mises à jour et informations importantes</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                date: "10-12-2024",
                title: "Activité anti Xa Rivaroxaban et Apixaban",
                desc: "Nous informons nos prescripteurs et nos patients de la disponibilité dans notre laboratoire de l'analyse 'Determination de l'activité anti-Xa du rivaroxaban et de l'apixaban'.",
              },
              {
                date: "24-04-2023",
                title: "CREATININE ENZYMATIQUE",
                desc: "Nous informons nos prescripteurs de la disponibilité au laboratoire de l'analyse créatinine par la méthode enzymatique (méthode de référence) pour mieux évaluer la fonction rénale.",
              },
              {
                date: "06-04-2023",
                title: "ACTIVITE ANTI Xa DU RIVAROXABAN",
                desc: "Nouvelle analyse disponible pour le suivi des patients sous anticoagulants.",
              },
              {
                date: "18-11-2019",
                title: "ACCRÉDITATION ISO15189",
                desc: "Le laboratoire d'analyses médicales Wadie Khrouf a obtenu l'accréditation selon la norme ISO 15189 depuis Octobre 2018.",
              },
            ].map((news, i) => (
              <div key={i} className="glass p-8 group card-glow hover:shadow-2xl hover:shadow-cyan-500/20">
                <div className="flex items-start gap-4">
                  <div className="text-cyan-400 font-bold text-sm whitespace-nowrap pt-1">{news.date}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{news.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="gradient-secondary hover:opacity-90 text-white" asChild>
              <Link href="/actualites">Voir toutes les actualités</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative z-10">
        <div className="container-custom">
          <div className="glass p-16 text-center">
            <h2 className="text-5xl font-bold text-white mb-6">Prêt à Prendre Rendez-vous?</h2>
            <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
              Contactez-nous dès aujourd&apos;hui pour planifier votre visite ou obtenir plus d&apos;informations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gradient-accent hover:opacity-90 text-white" asChild>
                <Link href="/documents">Formulaires</Link>
              </Button>
              <Button size="lg" className="gradient-primary hover:opacity-90 text-white" asChild>
                <Link href="/laboratoire">Nous Contacter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
