import chikooTree from "@/assets/chikoo-tree.jpg";

const AboutSection = () => (
  <section id="about" className="py-16 md:py-24">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img
            src={chikooTree}
            alt="Chikoo fruit growing on tree at Rushikesh's farm"
            className="w-full h-80 md:h-[28rem] object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            About the Farmer
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-5">
            👨‍🌾 Meet Rushikesh Borade
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Hello, I am <strong className="text-foreground">Rushikesh Borade</strong>, a farmer from{" "}
            <strong className="text-foreground">Alandi Devachi</strong>. We grow 100% organic chikoo
            without harmful chemicals and sell directly to customers for fresh and healthy fruits.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our family has been farming for generations. We believe in sustainable agriculture
            that respects the land and delivers the best tasting fruit straight to your table.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
