import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Comment fonctionne le générateur de posts LinkedIn ?",
    answer: "Notre IA analyse votre sujet et génère un post professionnel optimisé pour l'engagement LinkedIn. Vous entrez simplement votre idée, et l'IA crée un contenu structuré avec le bon ton et les bons hashtags en quelques secondes."
  },
  {
    question: "Puis-je personnaliser les posts générés ?",
    answer: "Absolument ! Chaque post généré est entièrement modifiable. Vous pouvez ajuster le ton, la longueur, ajouter ou retirer des éléments pour qu'il corresponde parfaitement à votre style et votre message."
  },
  {
    question: "Combien de posts puis-je générer avec le plan gratuit ?",
    answer: "Le plan gratuit vous permet de générer jusqu'à 5 posts par mois. C'est parfait pour tester l'outil et voir comment il peut améliorer votre présence sur LinkedIn. Le plan Pro offre des posts illimités."
  },
  {
    question: "L'IA peut-elle générer du contenu dans différents styles ?",
    answer: "Oui ! Notre IA s'adapte à différents styles : professionnel, inspirant, éducatif, storytelling, etc. Vous pouvez aussi spécifier le ton que vous souhaitez pour chaque post."
  },
  {
    question: "Puis-je annuler mon abonnement à tout moment ?",
    answer: "Oui, vous pouvez annuler votre abonnement Pro à tout moment depuis votre compte. Il n'y a aucun engagement, et vous garderez l'accès jusqu'à la fin de votre période de facturation."
  }
];

export default function FAQ() {
  return (
    <section className="py-16 md:py-24 lg:py-32" id="faq">
      <div className="container mx-auto max-w-3xl px-6">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Questions fréquentes
          </h2>
          <p className="text-lg text-muted-foreground">
            Tout ce que vous devez savoir sur notre générateur de posts.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-border rounded-lg px-6 data-[state=open]:bg-muted/30"
              data-testid={`faq-${index}`}
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
