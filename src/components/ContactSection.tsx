import { Phone, MessageCircle, MapPin } from "lucide-react";

const PHONE = "7722059126";
const WA_LINK = `https://wa.me/91${PHONE}?text=Hi%20Rushikesh%2C%20I%20want%20to%20order%20organic%20chikoos`;

const ContactSection = () => (
  <section id="contact" className="py-16 md:py-24 bg-muted">
    <div className="container">
      <div className="text-center mb-12">
        <span className="text-primary font-semibold text-sm uppercase tracking-wider">
          Order Now
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">
          📞 Contact Rushikesh
        </h2>
        <p className="text-muted-foreground mt-3 max-w-md mx-auto">
          To order fresh organic chikoos, contact us directly. No middlemen — farm to your doorstep.
        </p>
      </div>
      <div className="max-w-md mx-auto space-y-4">
        <a
          href={`tel:${PHONE}`}
          className="flex items-center gap-3 bg-background rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
            <Phone className="text-secondary" size={22} />
          </div>
          <div>
            <p className="font-semibold">Call Now</p>
            <p className="text-muted-foreground text-sm">{PHONE}</p>
          </div>
        </a>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-background rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="w-12 h-12 rounded-full bg-whatsapp/10 flex items-center justify-center flex-shrink-0">
            <MessageCircle className="text-whatsapp" size={22} />
          </div>
          <div>
            <p className="font-semibold">WhatsApp Order</p>
            <p className="text-muted-foreground text-sm">Send a message on WhatsApp</p>
          </div>
        </a>
        <div className="flex items-center gap-3 bg-background rounded-lg p-5 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <MapPin className="text-primary" size={22} />
          </div>
          <div>
            <p className="font-semibold">Farm Location</p>
            <p className="text-muted-foreground text-sm">Alandi Devachi, Maharashtra</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
