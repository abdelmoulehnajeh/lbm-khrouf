import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">LBM Khrouf</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Laboratoire d&apos;analyses médicales moderne offrant des services de qualité avec accréditation ISO
              15189.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-slate-400 hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/examens" className="text-slate-400 hover:text-white transition-colors">
                  Examens
                </Link>
              </li>
              <li>
                <Link href="/actualites" className="text-slate-400 hover:text-white transition-colors">
                  Actualités
                </Link>
              </li>
              <li>
                <Link href="/documents" className="text-slate-400 hover:text-white transition-colors">
                  Documents
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/examens" className="text-slate-400 hover:text-white transition-colors">
                  Examens Urgents
                </Link>
              </li>
              <li>
                <Link href="/examens" className="text-slate-400 hover:text-white transition-colors">
                  Examens à Jeun
                </Link>
              </li>
              <li>
                <Link href="/examens" className="text-slate-400 hover:text-white transition-colors">
                  Prélèvements
                </Link>
              </li>
              <li>
                <Link href="/laboratoire" className="text-slate-400 hover:text-white transition-colors">
                  À Propos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 text-slate-400">
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>+216 XX XXX XXX</span>
              </li>
              <li className="flex gap-2 text-slate-400">
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>contact@lbmkhrouf.tn</span>
              </li>
              <li className="flex gap-2 text-slate-400">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Sfax, Tunisie</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-slate-400">
          <p>&copy; 2025 LBM Khrouf. Tous droits réservés.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <Link href="#" className="hover:text-white transition-colors">
              Politique de Confidentialité
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Conditions d&apos;Utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
