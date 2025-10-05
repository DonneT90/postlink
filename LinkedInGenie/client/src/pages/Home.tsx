import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import HowItWorks from "@/components/HowItWorks";
import PostExamples from "@/components/PostExamples";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import ExampleModal from "@/components/ExampleModal";

export default function Home() {
  const [isExampleModalOpen, setIsExampleModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero onOpenExample={() => setIsExampleModalOpen(true)} />
        <Benefits />
        <HowItWorks />
        <PostExamples />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <ExampleModal 
        open={isExampleModalOpen} 
        onOpenChange={setIsExampleModalOpen}
      />
    </div>
  );
}
