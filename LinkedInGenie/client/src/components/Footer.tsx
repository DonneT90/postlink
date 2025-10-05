import { SiLinkedin, SiX } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded bg-gradient-to-br from-primary to-primary/70" />
              <span className="text-xl font-bold">LinkedGen</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Générez du contenu LinkedIn professionnel et engageant en quelques secondes avec l'intelligence artificielle.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a 
                  href="#benefits" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-benefits"
                >
                  Avantages
                </a>
              </li>
              <li>
                <a 
                  href="#how-it-works" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-how-it-works"
                >
                  Comment ça marche
                </a>
              </li>
              <li>
                <a 
                  href="#pricing" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-pricing"
                >
                  Tarifs
                </a>
              </li>
              <li>
                <a 
                  href="#faq" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-faq"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Légal</h3>
            <ul className="space-y-3 text-sm mb-6">
              <li>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-privacy"
                >
                  Politique de confidentialité
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-terms"
                >
                  Conditions d'utilisation
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-contact"
                >
                  Contact
                </a>
              </li>
            </ul>
            
            <div className="flex gap-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-linkedin"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-twitter"
              >
                <SiX className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} LinkedGen. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
