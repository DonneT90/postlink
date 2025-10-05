import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ThumbsUp, MessageCircle, Share2 } from "lucide-react";

interface ExampleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ExampleModal({ open, onOpenChange }: ExampleModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl" data-testid="modal-example">
        <DialogHeader>
          <DialogTitle>Exemple de post généré</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div className="flex-1">
              <div className="font-semibold text-foreground">Jean Dupont</div>
              <div className="text-sm text-muted-foreground">Expert Marketing Digital • 2 500 abonnés</div>
            </div>
          </div>
          
          <div className="text-foreground leading-relaxed whitespace-pre-line">
            {`🚀 3 erreurs qui tuent vos posts LinkedIn (et comment les éviter)

Après avoir analysé +500 posts, voici ce qui fait vraiment la différence :

❌ Erreur #1 : Commencer par "Je suis heureux d'annoncer..."
✅ Solution : Allez droit au but avec un hook percutant

❌ Erreur #2 : Des pavés de texte sans respiration
✅ Solution : Utilisez des sauts de ligne et des listes

❌ Erreur #3 : Aucun appel à l'action
✅ Solution : Posez une question pour engager la conversation

Le résultat ? Un engagement qui explose 📈

Quelle est votre astuce LinkedIn préférée ? 👇

#LinkedIn #Marketing #PersonalBranding`}
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              #LinkedIn
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              #Marketing
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              #PersonalBranding
            </span>
          </div>
          
          <div className="pt-4 border-t border-border flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <ThumbsUp className="h-4 w-4" />
              <span>342 J'aime</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              <span>67 Commentaires</span>
            </div>
            <div className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              <span>23 Partages</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
