import { Card } from "@/components/ui/card";
import { Sparkles, Clock, TrendingUp, Zap } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Contenu IA intelligent",
    description: "Notre IA analyse votre secteur et génère du contenu pertinent qui résonne avec votre audience."
  },
  {
    icon: Clock,
    title: "Gain de temps massif",
    description: "Plus besoin de passer des heures à créer du contenu. Générez des posts professionnels en quelques secondes."
  },
  {
    icon: TrendingUp,
    title: "Engagement maximisé",
    description: "Des posts optimisés pour l'algorithme LinkedIn qui augmentent vos likes, commentaires et partages."
  },
  {
    icon: Zap,
    title: "Simplicité extrême",
    description: "Interface intuitive et facile à utiliser. Pas besoin d'être expert en marketing pour créer du contenu de qualité."
  }
];

export default function Benefits() {
  return (
    <section className="py-16 md:py-24 lg:py-32" id="benefits">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Pourquoi choisir notre générateur ?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Créez du contenu qui fait la différence avec des outils conçus pour votre succès.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index} 
                className="p-6 hover-elevate transition-transform duration-200"
                data-testid={`card-benefit-${index}`}
              >
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
