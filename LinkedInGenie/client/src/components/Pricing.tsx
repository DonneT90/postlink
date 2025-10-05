import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Gratuit",
    price: "0€",
    period: "/mois",
    description: "Parfait pour commencer",
    features: [
      "5 posts par mois",
      "Modèles de base",
      "Support par email",
      "Accès à la communauté"
    ],
    cta: "Commencer gratuitement",
    variant: "outline" as const,
    popular: false
  },
  {
    name: "Pro",
    price: "29€",
    period: "/mois",
    description: "Pour les professionnels actifs",
    features: [
      "Posts illimités",
      "Tous les modèles premium",
      "Support prioritaire 24/7",
      "Analyses détaillées",
      "Planification de posts",
      "Export PDF/Image"
    ],
    cta: "Essayer Pro gratuitement",
    variant: "default" as const,
    popular: true
  }
];

export default function Pricing() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted/30" id="pricing">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Tarifs simples et transparents
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Commencez gratuitement, passez à Pro quand vous êtes prêt.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative p-8 space-y-6 hover-elevate transition-transform duration-200 ${
                plan.popular ? 'border-primary shadow-lg' : ''
              }`}
              data-testid={`card-plan-${index}`}
            >
              {plan.popular && (
                <Badge 
                  className="absolute -top-3 left-1/2 -translate-x-1/2"
                  data-testid="badge-popular"
                >
                  Le plus populaire
                </Badge>
              )}
              
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>
              
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              
              <Button 
                variant={plan.variant}
                className="w-full text-base"
                size="lg"
                asChild
                data-testid={`button-signup-${plan.name.toLowerCase()}`}
              >
                <a href="/auth">
                  {plan.cta}
                </a>
              </Button>
              
              <div className="space-y-3 pt-6 border-t border-border">
                {plan.features.map((feature, fIndex) => (
                  <div 
                    key={fIndex} 
                    className="flex items-start gap-3"
                    data-testid={`feature-${index}-${fIndex}`}
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 flex-shrink-0 mt-0.5">
                      <Check className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="text-foreground leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
