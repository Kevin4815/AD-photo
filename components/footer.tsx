import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif mb-4">AD Photo</h3>
            <p className="text-sm opacity-80">
              Photographe professionnel basé à Paris, spécialisé en portraits et événements.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-medium mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="opacity-80 hover:opacity-100 transition-opacity">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="opacity-80 hover:opacity-100 transition-opacity">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-80 hover:opacity-100 transition-opacity">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-medium mb-4">Services</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Portraits Individuels</li>
              <li>Mariages</li>
              <li>Événements</li>
              <li>Photographie Produit</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:contact@alexandredubois.fr" className="opacity-80 hover:opacity-100 transition-opacity">
                  contact@alexandredubois.fr
                </a>
              </li>
              <li>
                <a href="tel:+33612345678" className="opacity-80 hover:opacity-100 transition-opacity">
                  +33 6 12 34 56 78
                </a>
              </li>
              <li className="opacity-80">Paris, France</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="opacity-80">© {new Date().getFullYear()} Alexandre Dubois Photography. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
              Instagram
            </a>
            <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
              Facebook
            </a>
            <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
