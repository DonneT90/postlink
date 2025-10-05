import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface HeroProps {
  onOpenExample: () => void;
}

export default function Hero({ onOpenExample }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-16 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(33,150,243,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(33,150,243,0.05),transparent_50%)]" />
      
      <div className="container relative mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Propulsé par l'IA
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Générez des posts LinkedIn engageants en{" "}
              <span className="text-primary">30 secondes</span>
            </h1>
            
            <p className="text-lg text-muted-foreground md:text-xl max-w-xl">
              Transformez vos idées en contenu professionnel qui capte l'attention et booste votre visibilité sur LinkedIn.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
              <Button 
                size="lg" 
                className="text-base"
                asChild
                data-testid="button-signup-hero"
              >
                <a href="/auth">
                  ✍️ Commencer gratuitement
                </a>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base"
                onClick={onOpenExample}
                data-testid="button-view-example"
              >
                Voir un exemple
              </Button>
            </div>
          </div>
          
          <div className="relative" data-testid="hero-mockup">
            <div className="relative rounded-lg bg-card border border-card-border p-6 shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-primary/70" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-32 rounded bg-muted" />
                    <div className="h-2 w-24 rounded bg-muted" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="h-3 w-full rounded bg-muted" />
                  <div className="h-3 w-full rounded bg-muted" />
                  <div className="h-3 w-4/5 rounded bg-muted" />
                </div>
                
                <div className="flex gap-2">
                  <div className="h-2 w-16 rounded bg-primary/30" />
                  <div className="h-2 w-20 rounded bg-primary/30" />
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex gap-6">
                    <div className="h-2 w-12 rounded bg-muted" />
                    <div className="h-2 w-16 rounded bg-muted" />
                    <div className="h-2 w-14 rounded bg-muted" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
