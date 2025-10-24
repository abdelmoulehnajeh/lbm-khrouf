"use client"

import { useState, useMemo } from "react"
import { Search, Filter, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
  },
  {
    id: 2,
    name: "Glycémie",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: false,
    fasting: true,
    description: "Mesure du taux de glucose sanguin",
  },
  {
    id: 3,
    name: "Cholestérol",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: false,
    fasting: true,
    description: "Profil lipidique complet",
  },
  {
    id: 4,
    name: "Triglycérides",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: false,
    fasting: true,
    description: "Mesure des triglycérides sanguins",
  },
  {
    id: 5,
    name: "Hémoglobine",
    category: "Hématologie",
    specialty: "Hématologie",
    urgent: true,
    fasting: false,
    description: "Numération formule sanguine",
  },
  {
    id: 6,
    name: "Potassium",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: true,
    fasting: false,
    description: "Dosage du potassium sérique",
  },
  {
    id: 7,
    name: "Troponine T",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: true,
    fasting: false,
    description: "Marqueur cardiaque",
  },
  {
    id: 8,
    name: "Acide Urique",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: false,
    fasting: true,
    description: "Dosage de l'acide urique",
  },
  {
    id: 9,
    name: "Urée",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: false,
    fasting: true,
    description: "Évaluation de la fonction rénale",
  },
  {
    id: 10,
    name: "Sérologie COVID-19",
    category: "Virologie",
    specialty: "Virologie",
    urgent: false,
    fasting: false,
    description: "Test sérologique du COVID-19",
  },
  {
    id: 11,
    name: "Gaz du Sang",
    category: "Biochimie",
    specialty: "Biochimie",
    urgent: true,
    fasting: false,
    description: "Analyse des gaz sanguins",
  },
  {
    id: 12,
    name: "D-Dimère",
    category: "Hémostase",
    specialty: "Hémostase",
    urgent: true,
    fasting: false,
    description: "Marqueur de thrombose",
  },
]

const SPECIALTIES = ["Tous", "Biochimie", "Hématologie", "Virologie", "Hémostase"]

export default function ExamsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("Tous")
  const [filterUrgent, setFilterUrgent] = useState(false)
  const [filterFasting, setFilterFasting] = useState(false)

  const filteredExams = useMemo(() => {
    return EXAMS_DATA.filter((exam) => {
      const matchesSearch =
        exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exam.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesSpecialty = selectedSpecialty === "Tous" || exam.specialty === selectedSpecialty
      const matchesUrgent = !filterUrgent || exam.urgent
      const matchesFasting = !filterFasting || exam.fasting

      return matchesSearch && matchesSpecialty && matchesUrgent && matchesFasting
    })
  }, [searchTerm, selectedSpecialty, filterUrgent, filterFasting])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <section className="relative py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Nos Examens</h1>
          <p className="text-lg md:text-xl opacity-90 text-blue-100">
            Découvrez notre gamme complète d&apos;analyses médicales
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                type="search"
                placeholder="Rechercher un examen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 border-slate-600 bg-white/10 text-white placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-300" />
              <span className="text-sm font-medium text-slate-300">Filtrer par:</span>
            </div>
            <button
              onClick={() => setFilterUrgent(!filterUrgent)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterUrgent
                  ? "bg-red-500/30 text-red-200 border border-red-500/50"
                  : "bg-white/10 text-slate-300 border border-white/20 hover:bg-white/20"
              }`}
            >
              Urgents
            </button>
            <button
              onClick={() => setFilterFasting(!filterFasting)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterFasting
                  ? "bg-amber-500/30 text-amber-200 border border-amber-500/50"
                  : "bg-white/10 text-slate-300 border border-white/20 hover:bg-white/20"
              }`}
            >
              À Jeun
            </button>
          </div>

          {/* Specialty Filter */}
          <div className="flex flex-wrap gap-2">
            {SPECIALTIES.map((specialty) => (
              <button
                key={specialty}
                onClick={() => setSelectedSpecialty(specialty)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedSpecialty === specialty
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                    : "bg-white/10 text-slate-300 hover:bg-white/20 border border-white/20"
                }`}
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container-custom">
          <div className="mb-6">
            <p className="text-slate-300">
              {filteredExams.length} examen{filteredExams.length !== 1 ? "s" : ""} trouvé
              {filteredExams.length !== 1 ? "s" : ""}
            </p>
          </div>

          {filteredExams.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExams.map((exam) => (
                <Link
                  key={exam.id}
                  href={`/examens/${exam.id}`}
                  className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 hover:border-white/40 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {exam.name}
                      </h3>
                      <p className="text-sm text-slate-400 mt-1">{exam.specialty}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-cyan-300 transition-colors" />
                  </div>

                  <p className="text-slate-300 text-sm mb-4">{exam.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {exam.urgent && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-300 border border-red-500/30">
                        Urgent
                      </span>
                    )}
                    {exam.fasting && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        À Jeun
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-300 text-lg">Aucun examen ne correspond à votre recherche.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedSpecialty("Tous")
                  setFilterUrgent(false)
                  setFilterFasting(false)
                }}
                className="mt-4 border-white/20 text-white hover:bg-white/10"
              >
                Réinitialiser les filtres
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
