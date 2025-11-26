"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Merci pour votre message ! Je vous répondrai dans les plus brefs délais.")
  }

  return (
    <div className="min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif mb-6 text-balance">Contact</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Parlons de votre projet. Je suis à votre écoute pour donner vie à vos idées.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Nom complet *
                </label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jean Dupont"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jean.dupont@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">
                  Téléphone
                </label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="06 12 34 56 78"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-2">
                  Type de prestation *
                </label>
                <select
                  id="service"
                  required
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-input focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Sélectionnez une option</option>
                  <option value="portrait">Portrait</option>
                  <option value="wedding">Mariage</option>
                  <option value="event">Événement</option>
                  <option value="product">Produit</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Parlez-moi de votre projet..."
                  rows={6}
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Envoyer le message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-serif mb-6">Informations</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Email</h3>
                  <a
                    href="mailto:contact@alexandredubois.fr"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    contact@alexandredubois.fr
                  </a>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Téléphone</h3>
                  <a href="tel:+33612345678" className="text-muted-foreground hover:text-foreground transition-colors">
                    +33 6 12 34 56 78
                  </a>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Studio</h3>
                  <p className="text-muted-foreground">
                    15 Rue de la Photographie
                    <br />
                    75010 Paris, France
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Horaires</h3>
                  <p className="text-muted-foreground">
                    Lundi - Vendredi: 9h - 18h
                    <br />
                    Weekend: Sur rendez-vous
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-4">Réseaux sociaux</h3>
                  <div className="flex gap-4">
                    <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Instagram
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Facebook
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-muted p-6">
              <h3 className="font-medium mb-3">Délai de réponse</h3>
              <p className="text-muted-foreground leading-relaxed">
                Je m'engage à répondre à toutes les demandes dans les 24 heures ouvrées. Pour les demandes urgentes,
                n'hésitez pas à m'appeler directement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
