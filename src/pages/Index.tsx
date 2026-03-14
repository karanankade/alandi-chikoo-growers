import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import BenefitsSection from "@/components/BenefitsSection";
import GallerySection from "@/components/GallerySection";
import PosterSection from "@/components/PosterSection";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <BenefitsSection />
      <GallerySection />
      <PosterSection />
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container text-center text-sm text-muted-foreground">
          <p className="font-heading text-lg font-semibold text-foreground mb-1">
            🍈 Rushikesh Borade – Organic Chikoo Farm
          </p>
          <p>Alandi Devachi, Maharashtra • Farm fresh chikoos delivered to you</p>
        </div>
      </footer>

      <FloatingWhatsApp />
    </main>
  );
};

export default Index;
