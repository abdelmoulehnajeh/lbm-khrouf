import { Calendar, ChevronLeft, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const NEWS_DATA = [
  {
    id: 1,
    title: "Activité anti Xa Rivaroxaban et Apixaban",
    date: "10-12-2024",
    category: "Nouveauté",
    excerpt: "Nouvelle analyse disponible pour le suivi des anticoagulants",
    content:
      "Nous sommes heureux d'annoncer la disponibilité de l'analyse de l'activité anti Xa pour le Rivaroxaban et l'Apixaban. Cette analyse permet un suivi optimal du traitement anticoagulant.\n\nCette nouvelle analyse offre une précision accrue et des résultats rapides pour optimiser votre traitement.",
  },
  {
    id: 2,
    title: "CREATININE ENZYMATIQUE",
    date: "24-04-2023",
    category: "Service",
    excerpt: "Méthode de référence pour l'évaluation de la fonction rénale",
    content:
      "Nous informons nos prescripteurs de la disponibilité au laboratoire de l'analyse créatinine par la méthode enzymatique (méthode de référence) pour mieux évaluer la fonction rénale.\n\nCette méthode offre une meilleure précision et une évaluation plus fiable de la fonction rénale.",
  },
]

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  const news = NEWS_DATA.find((n) => n.id === Number.parseInt(params.id))

  if (!news) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Article non trouvé</h1>
          <Button asChild>
            <Link href="/actualites">Retour aux actualités</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="container-custom py-8">
          <Link href="/actualites" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
            <ChevronLeft className="w-4 h-4" />
            Retour aux actualités
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                  {news.category}
                </span>
                <div className="flex items-center gap-1 text-slate-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  {news.date}
                </div>
              </div>
              <h1 className="text-4xl font-bold text-slate-900">{news.title}</h1>
            </div>

            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Share2 className="w-4 h-4" />
              Partager
            </Button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container-custom max-w-3xl">
          <div className="bg-white rounded-xl p-8 border border-slate-200">
            <div className="prose prose-slate max-w-none">
              {news.content.split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-lg text-slate-600 leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Related Actions */}
            <div className="mt-12 pt-8 border-t border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Actions Rapides</h3>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-gradient-primary hover:opacity-90" asChild>
                  <Link href="/examens">Consulter les Examens</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/documents">Télécharger les Formulaires</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
