import { ChevronLeft, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const EXAMS_DATA = [
  {
    id: 1,
    name: "Créatinine",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: true,
    fasting: true,
    description: "Évaluation de la fonction rénale",
    details:
      "La créatinine est un déchet produit par les muscles. Elle est filtrée par les reins et excrétée dans l'urine.",
    normalRange: "0.7 - 1.3 mg/dL",
    specimen: "Sérum",
    turnaround: "24 heures",
    preparation: "Pas de préparation spéciale requise",
  },
  {
    id: 2,
    name: "Glycémie",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: false,
    fasting: true,
    description: "Mesure du taux de glucose sanguin",
    details: "La glycémie mesure la concentration de glucose dans le sang.",
    normalRange: "70 - 100 mg/dL (à jeun)",
    specimen: "Plasma",
    turnaround: "24 heures",
    preparation: "Jeûne de 8-12 heures requis",
  },
]

export default function ExamDetailPage({ params }: { params: { id: string } }) {
  const exam = EXAMS_DATA.find((e) => e.id === Number.parseInt(params.id))

  if (!exam) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Examen non trouvé</h1>
          <Button asChild>
            <Link href="/examens">Retour aux examens</Link>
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
          <Link href="/examens" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
            <ChevronLeft className="w-4 h-4" />
            Retour aux examens
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">{exam.name}</h1>
              <p className="text-lg text-slate-600">{exam.specialty}</p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Télécharger
              </Button>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Share2 className="w-4 h-4" />
                Partager
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container-custom max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-xl p-8 border border-slate-200 mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Description</h2>
                <p className="text-slate-600 leading-relaxed">{exam.details}</p>
              </div>

              <div className="bg-white rounded-xl p-8 border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Informations Techniques</h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">Valeurs Normales</h3>
                    <p className="text-slate-600 bg-slate-50 p-4 rounded-lg">{exam.normalRange}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">Type de Prélèvement</h3>
                    <p className="text-slate-600 bg-slate-50 p-4 rounded-lg">{exam.specimen}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">Délai de Résultat</h3>
                    <p className="text-slate-600 bg-slate-50 p-4 rounded-lg">{exam.turnaround}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">Préparation</h3>
                    <p className="text-slate-600 bg-slate-50 p-4 rounded-lg">{exam.preparation}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-white rounded-xl p-6 border border-slate-200 sticky top-20">
                <h3 className="font-bold text-slate-900 mb-4">Caractéristiques</h3>

                <div className="space-y-4">
                  {exam.urgent && (
                    <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                      <span className="text-2xl">⚡</span>
                      <div>
                        <p className="font-semibold text-red-900">Examen Urgent</p>
                        <p className="text-sm text-red-700">Résultats rapides</p>
                      </div>
                    </div>
                  )}

                  {exam.fasting && (
                    <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <span className="text-2xl">🍽️</span>
                      <div>
                        <p className="font-semibold text-amber-900">À Jeun</p>
                        <p className="text-sm text-amber-700">Jeûne requis</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <span className="text-2xl">📋</span>
                    <div>
                      <p className="font-semibold text-blue-900">Catégorie</p>
                      <p className="text-sm text-blue-700">{exam.category}</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-gradient-primary hover:opacity-90" asChild>
                  <Link href="/documents">Demander cet Examen</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
