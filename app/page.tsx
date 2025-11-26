import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const featuredWorks = [
    {
      id: 1,
      title: "Portraits Intimes",
      category: "Portrait",
      image: "/intimate-black-and-white-portrait-photography.jpg",
    },
    {
      id: 2,
      title: "Paysages Urbains",
      category: "Urbain",
      image: "/minimal-urban-architecture-photography.jpg",
    },
    {
      id: 3,
      title: "Nature Sauvage",
      category: "Nature",
      image: "/dramatic-nature-landscape-photography.jpg",
    },
    {
      id: 4,
      title: "Moments Capturés",
      category: "Événementiel",
      image: "/candid-wedding-moment-photography.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image src="/professional-photography-studio-black-and-white.jpg" alt="Hero" fill className="object-cover brightness-50" priority />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-6xl md:text-8xl font-serif mb-6 text-balance">Capturer l'Essence</h1>
          <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto text-white">
            Photographe professionnel spécialisé en portraits et événements
          </p>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-foreground rounded"
          >
            <Link href="/portfolio">Découvrir mon travail</Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-balance">Une Passion pour l'Image</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Avec plus de 10 ans d'expérience, je transforme vos moments précieux en souvenirs intemporels. Mon
              approche combine technique maîtrisée et sensibilité artistique pour créer des images qui racontent votre
              histoire.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Chaque séance photo est une collaboration unique où j'écoute vos besoins pour capturer l'authenticité et
              l'émotion de l'instant.
            </p>
            <Button asChild>
              <Link href="/about">En savoir plus</Link>
            </Button>
          </div>
          <div className="relative h-[600px]">
            <Image src="/professional-photographer-with-camera-black-and-wh.jpg" alt="À propos" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 px-4 md:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-balance">Travaux Sélectionnés</h2>
            <p className="text-lg text-muted-foreground">Un aperçu de mes réalisations récentes</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredWorks.map((work) => (
              <Link key={work.id} href={`/portfolio`} className="group relative h-[500px] overflow-hidden bg-card">
                <Image
                  src={work.image || "/placeholder.svg"}
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-8 text-white">
                    <p className="text-sm uppercase tracking-wider mb-2">{work.category}</p>
                    <h3 className="text-2xl font-serif">{work.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/portfolio">Voir tout le portfolio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-balance">Services</h2>
          <p className="text-lg text-muted-foreground">Des prestations adaptées à tous vos besoins</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Portraits",
              description: "Séances individuelles ou familiales en studio ou en extérieur",
              icon: "📸",
            },
            {
              title: "Mariages",
              description: "Couverture complète de votre jour spécial avec discrétion et professionnalisme",
              icon: "💍",
            },
            {
              title: "Événements",
              description: "Documentation de vos événements professionnels et privés",
              icon: "🎉",
            },
          ].map((service, index) => (
            <div key={index} className="text-center p-8 bg-card">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 md:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-balance">Prêt à Immortaliser vos Moments ?</h2>
          <p className="text-xl mb-8 text-balance opacity-90">
            Contactez-moi pour discuter de votre projet et recevoir un devis personnalisé
          </p>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            <Link href="/contact">Me contacter</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
