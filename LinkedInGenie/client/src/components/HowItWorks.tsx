import { Badge } from "@/components/ui/badge";
import { FileText, Wand2, Share2 } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: FileText,
    title: "Décrivez votre idée",
    description: "Entrez simplement le sujet ou l'idée que vous souhaitez partager sur LinkedIn."
  },
  {
    number: 2,
    icon: Wand2,
    title: "L'IA génère le contenu",
    description: "Notre intelligence artificielle crée un post engageant et professionnel en quelques secondes."
  },
  {
    number: 3,
    icon: Share2,
    title: "Publiez et engagez",
    description: "Copiez votre post optimisé et publiez-le sur LinkedIn pour maximiser votre impact."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted/30" id="how-it-works">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Comment ça marche ?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trois étapes simples pour transformer vos idées en contenu viral.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3 relative">
          <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-border" 
               style={{ width: 'calc(100% - 12rem)', left: '6rem' }} />
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div 
                key={index} 
                className="relative space-y-4 text-center"
                data-testid={`step-${index}`}
              >
                <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-primary/70 opacity-10" />
                  <Badge 
                    variant="default" 
                    className="relative h-16 w-16 rounded-full text-xl font-bold flex items-center justify-center"
                  >
                    {step.number}
                  </Badge>
                </div>
                
                <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
