import { MessageCircle } from "lucide-react";

const PHONE = "7722059126";
const WA_LINK = `https://wa.me/91${PHONE}?text=Hi%20Rushikesh%2C%20I%20want%20to%20order%20organic%20chikoos`;

const FloatingWhatsApp = () => (
  <a
    href={WA_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
    aria-label="Order on WhatsApp"
  >
    <MessageCircle size={28} />
  </a>
);

export default FloatingWhatsApp;
