import { Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"

const NEWS_DATA = [
  {
    id: 1,
    title: "Activité anti Xa Rivaroxaban et Apixaban",
    date: "10-12-2024",
    category: "Nouveauté",
    excerpt: "Nouvelle analyse disponible pour le suivi des anticoagulants",
    content:
      "Nous sommes heureux d&apos;annoncer la disponibilité de l&apos;analyse de l&apos;activité anti Xa pour le Rivaroxaban et l&apos;Apixaban. Cette analyse permet un suivi optimal du traitement anticoagulant.",
  },
  {
    id: 2,
    title: "CREATININE ENZYMATIQUE",
    date: "24-04-2023",
    category: "Service",
    excerpt: "Méthode de référence pour l&apos;évaluation de la fonction rénale",
    content:
      "Nous informons nos prescripteurs de la disponibilité au laboratoire de l&apos;analyse créatinine par la méthode enzymatique (méthode de référence) pour mieux évaluer la fonction rénale.",
  },
  {
    id: 3,
    title: "ACTIVITE ANTI Xa DU RIVAROXABAN",
    date: "06-04-2023",
    category: "Nouveauté",
    excerpt: "Nouvelle analyse pour le suivi du traitement",
    content:
      "Nous annonçons la disponibilité de l&apos;analyse de l&apos;activité anti Xa du Rivaroxaban pour un suivi optimal de votre traitement anticoagulant.",
  },
  {
    id: 4,
    title: "SÉROLOGIE COVID-19",
    date: "10-08-2020",
    category: "Service",
    excerpt: "Test sérologique du Covid-19 disponible",
    content:
      "Nous informons nos patients et nos prescripteurs de la disponibilité du test sérologique du Covid-19 pour la détection des anticorps.",
  },
  {
    id: 5,
    title: "ACCRÉDITATION ISO15189",
    date: "18-11-2019",
    category: "Certification",
    excerpt: "Laboratoire accrédité selon la norme ISO 15189",
    content:
      "Nous informons notre chère clientèle que le laboratoire d&apos;analyses médicales Wadie Khrouf a obtenu l&apos;accréditation selon la norme ISO 15189 depuis Octobre 2018.",
  },
  {
    id: 6,
    title: "NOUVEAU LOCAUX",
    date: "24-10-2016",
    category: "Infrastructure",
    excerpt: "Inauguration de nos nouveaux locaux",
    content:
      "Nous sommes fiers d&apos;annoncer l&apos;inauguration de nos nouveaux locaux modernes et équipés des dernières technologies.",
  },
]

export default function ActualitesPage() {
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
              Actualités
            </h1>
            <p className="text-xl opacity-90">Restez informé de nos dernières nouvelles et mises à jour</p>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-16">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {NEWS_DATA.map((news) => (
                <Link
                  key={news.id}
                  href={`/actualites/${news.id}`}
                  className="group bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-cyan-500/30 hover:bg-white/20 hover:border-cyan-400/50 transition-all duration-300"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/30 text-cyan-300 border border-cyan-500/50">
                        {news.category}
                      </span>
                      <div className="flex items-center gap-1 text-slate-400 text-sm">
                        <Calendar className="w-4 h-4" />
                        {news.date}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                      {news.title}
                    </h3>

                    <p className="text-slate-300 mb-4 line-clamp-2">{news.excerpt}</p>

                    <div className="flex items-center gap-2 text-cyan-400 font-semibold group-hover:gap-3 transition-all">
                      Lire plus
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16">
          <div className="container-custom">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">Chronologie des Mises à Jour</h2>

            <div className="max-w-3xl mx-auto">
              {NEWS_DATA.slice(0, 5).map((news, i) => (
                <div key={news.id} className="flex gap-6 pb-8 relative">
                  {/* Timeline line */}
                  {i !== NEWS_DATA.length - 1 && (
                    <div className="absolute left-6 top-12 w-0.5 h-12 bg-gradient-to-b from-cyan-400 to-slate-600"></div>
                  )}

                  {/* Timeline dot */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                      {i + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <p className="text-sm text-slate-400 mb-1">{news.date}</p>
                    <h3 className="text-lg font-bold text-white mb-2">{news.title}</h3>
                    <p className="text-slate-300">{news.excerpt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
