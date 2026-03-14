import { Check } from "lucide-react";

const benefits = [
  "100% Organic",
  "No Chemicals",
  "Naturally Sweet",
  "Fresh from Farm",
  "Direct Farmer Sale",
  "Harvested Daily",
];

const BenefitsSection = () => (
  <section id="benefits" className="py-16 md:py-24 bg-muted">
    <div className="container">
      <div className="text-center mb-12">
        <span className="text-primary font-semibold text-sm uppercase tracking-wider">
          Why Choose Us
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">
          🌱 Benefits of Our Chikoos
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {benefits.map((b) => (
          <div
            key={b}
            className="flex items-center gap-3 bg-background rounded-lg p-4 shadow-sm"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Check size={18} className="text-primary" />
            </div>
            <span className="font-medium text-sm md:text-base">{b}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
