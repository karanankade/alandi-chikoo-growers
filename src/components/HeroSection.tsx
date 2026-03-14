import { Phone, MessageCircle } from "lucide-react";
import heroImg from "@/assets/chikoo-hero.jpg";

const PHONE = "7722059126";
const WA_LINK = `https://wa.me/91${PHONE}?text=Hi%20Rushikesh%2C%20I%20want%20to%20order%20organic%20chikoos`;

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-end pb-12 md:items-center md:pb-0">
    <img
      src={heroImg}
      alt="Fresh organic chikoos from Alandi Devachi farm"
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/10" />
    <div className="container relative z-10">
      <div className="max-w-lg">
        <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-4">
          🌱 100% Organic
        </span>
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-background leading-tight mb-3">
          Fresh Organic Chikoos 🍈
        </h1>
        <p className="text-background/90 text-lg md:text-xl mb-2">
          Directly From Our Farm in Alandi Devachi
        </p>
        <p className="text-background font-heading text-3xl md:text-4xl font-bold mb-1">
          ₹120 <span className="text-lg font-body font-normal text-background/80">per kg</span>
        </p>
        <p className="text-background/70 text-sm mb-8">
          Farm Fresh • Naturally Grown • Direct From Farmer
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={`tel:${PHONE}`}
            className="flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            <Phone size={22} /> Call Now
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-whatsapp text-whatsapp-foreground font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={22} /> WhatsApp Order
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
