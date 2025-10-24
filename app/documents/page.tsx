import { Download, FileText, Worm as Form, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const DOCUMENTS = [
  {
    id: 1,
    title: "Formulaire de Prélèvement",
    description: "Formulaire à remplir avant votre visite",
    category: "Formulaires",
    icon: Form,
    downloadUrl: "#",
  },
  {
    id: 2,
    title: "Guide des Examens",
    description: "Guide complet de nos examens disponibles",
    category: "Guides",
    icon: FileText,
    downloadUrl: "#",
  },
  {
    id: 3,
    title: "Recommandations de Prélèvement",
    description: "Recommandations pour préparer votre prélèvement",
    category: "Guides",
    icon: FileText,
    downloadUrl: "#",
  },
  {
    id: 4,
    title: "Politique de Confidentialité",
    description: "Notre politique de protection des données",
    category: "Légal",
    icon: FileText,
    downloadUrl: "#",
  },
  {
    id: 5,
    title: "Conditions d'Utilisation",
    description: "Conditions générales d'utilisation",
    category: "Légal",
    icon: FileText,
    downloadUrl: "#",
  },
  {
    id: 6,
    title: "Formulaire de Consentement",
    description: "Formulaire de consentement éclairé",
    category: "Formulaires",
    icon: Form,
    downloadUrl: "#",
  },
]

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <section className="relative py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Documents & Formulaires</h1>
          <p className="text-lg md:text-xl opacity-90 text-blue-100">
            Téléchargez les documents nécessaires pour votre visite
          </p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Prendre Rendez-vous",
                description: "Planifiez votre visite",
                icon: "📅",
              },
              {
                title: "Télécharger les Formulaires",
                description: "Préparez votre visite",
                icon: "📋",
              },
              {
                title: "Nous Contacter",
                description: "Posez vos questions",
                icon: "📞",
              },
            ].map((action, i) => (
              <div
                key={i}
                className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-center hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-4xl mb-3">{action.icon}</div>
                <h3 className="font-bold text-white mb-1">{action.title}</h3>
                <p className="text-sm text-blue-100">{action.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Nos Documents</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DOCUMENTS.map((doc) => {
              const Icon = doc.icon
              return (
                <div
                  key={doc.id}
                  className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 hover:bg-white/20 hover:border-white/40 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="w-8 h-8 text-cyan-400" />
                    <span className="text-xs font-medium px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/30">
                      {doc.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{doc.title}</h3>
                  <p className="text-blue-100 text-sm mb-6">{doc.description}</p>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:opacity-90 gap-2 text-white"
                      asChild
                    >
                      <Link href={doc.downloadUrl}>
                        <Download className="w-4 h-4" />
                        Télécharger
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      <Eye className="w-4 h-4" />
                      Aperçu
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">Questions Fréquentes</h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "Comment préparer mon prélèvement?",
                answer:
                  "Consultez notre guide de préparation. Pour la plupart des analyses, un jeûne de 8-12 heures est recommandé. Consultez votre prescripteur pour les instructions spécifiques.",
              },
              {
                question: "Quand recevrai-je mes résultats?",
                answer:
                  "Les résultats sont généralement disponibles dans les 24-48 heures. Les analyses urgentes peuvent être disponibles plus rapidement.",
              },
              {
                question: "Comment accéder à mes résultats?",
                answer:
                  "Vous pouvez accéder à vos résultats via notre portail en ligne ou en contactant directement le laboratoire.",
              },
              {
                question: "Mes données sont-elles sécurisées?",
                answer:
                  "Oui, nous respectons strictement la confidentialité et la protection de vos données conformément aux normes ISO 15189.",
              },
            ].map((faq, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <h3 className="font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-blue-100">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-t border-white/10">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Besoin d&apos;Aide?</h2>
          <p className="text-lg mb-8 opacity-90 text-blue-100">Contactez-nous pour toute question ou assistance</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100" asChild>
              <Link href="/laboratoire">Nous Contacter</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
              asChild
            >
              <Link href="/examens">Voir les Examens</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
