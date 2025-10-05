import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, MessageCircle, Share2 } from "lucide-react";

const examples = [
  {
    author: "Marie Dubois",
    role: "Marketing Manager",
    content: "🚀 Vous avez du mal à créer du contenu LinkedIn régulièrement ?\n\nJe viens de découvrir un outil qui change la donne. En 30 secondes, je génère des posts professionnels qui résonnent avec mon audience.\n\nLe résultat ? +300% d'engagement en un mois.\n\nLa création de contenu ne devrait jamais être une corvée. #LinkedIn #Marketing",
    likes: 247,
    comments: 32,
    shares: 18
  },
  {
    author: "Thomas Martin",
    role: "Coach Business",
    content: "💡 Le secret du succès sur LinkedIn n'est pas de poster plus.\n\nC'est de poster mieux.\n\nVoici 3 leçons que j'ai apprises :\n\n1. La qualité bat toujours la quantité\n2. L'authenticité crée la connexion\n3. La régularité construit la confiance\n\nQuel est votre plus grand défi avec LinkedIn ? #Coaching #PersonalBranding",
    likes: 189,
    comments: 45,
    shares: 12
  },
  {
    author: "Sophie Lefebvre",
    role: "Entrepreneure",
    content: "📊 Résultats du dernier trimestre :\n\n→ 500K de CA\n→ 25 nouveaux clients\n→ 3 collaborateurs embauchés\n\nTout ça en partageant régulièrement sur LinkedIn.\n\nLe personal branding n'est pas du narcissisme. C'est du business intelligent.\n\nVous commencez quand ? #Entrepreneuriat #LinkedIn",
    likes: 312,
    comments: 28,
    shares: 24
  }
];

export default function PostExamples() {
  return (
    <section className="py-16 md:py-24 lg:py-32" id="examples">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Exemples de posts générés
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez le type de contenu que notre IA peut créer pour vous.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {examples.map((example, index) => (
            <Card 
              key={index} 
              className="p-6 space-y-4 hover-elevate transition-transform duration-200"
              data-testid={`card-example-${index}`}
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-semibold">
                  {example.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground">{example.author}</div>
                  <div className="text-sm text-muted-foreground">{example.role}</div>
                </div>
              </div>
              
              <div className="text-sm leading-relaxed text-foreground whitespace-pre-line line-clamp-6">
                {example.content}
              </div>
              
              <div className="pt-4 border-t border-border flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5" data-testid={`likes-${index}`}>
                  <ThumbsUp className="h-4 w-4" />
                  <span>{example.likes}</span>
                </div>
                <div className="flex items-center gap-1.5" data-testid={`comments-${index}`}>
                  <MessageCircle className="h-4 w-4" />
                  <span>{example.comments}</span>
                </div>
                <div className="flex items-center gap-1.5" data-testid={`shares-${index}`}>
                  <Share2 className="h-4 w-4" />
                  <span>{example.shares}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
