import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, User, Mail, Calendar } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function Dashboard() {
  const { user, logoutMutation } = useAuth();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background">
      <header className="border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-6 max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-primary to-primary/70" />
            <span className="text-xl font-bold">LinkedGen</span>
          </div>

          <Button
            variant="ghost"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            {logoutMutation.isPending ? "Déconnexion..." : "Déconnexion"}
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Bienvenue, {user.name} !
            </h1>
            <p className="text-lg text-muted-foreground">
              Votre espace personnel pour générer des posts LinkedIn engageants
            </p>
          </div>

          <Card className="p-8">
            <h2 className="text-2xl font-semibold mb-6">Mon profil</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Nom</p>
                  <p className="text-lg font-medium" data-testid="text-user-name">
                    {user.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-lg font-medium" data-testid="text-user-email">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Membre depuis</p>
                  <p className="text-lg font-medium" data-testid="text-user-created">
                    {format(new Date(user.createdAt), "d MMMM yyyy", { locale: fr })}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-primary/5 to-background">
            <h2 className="text-2xl font-semibold mb-4">Prêt à créer ?</h2>
            <p className="text-muted-foreground mb-6">
              Commencez à générer des posts LinkedIn professionnels et engageants dès maintenant.
            </p>
            <Button size="lg" data-testid="button-start-creating">
              Générer mon premier post
            </Button>
          </Card>
        </div>
      </main>
    </div>
  );
}
