import img1 from "@/assets/chikoo-pile.jpg";
import img2 from "@/assets/chikoo-ground.jpg";
import img3 from "@/assets/chikoo-branches.jpg";
import img4 from "@/assets/chikoo-canopy.jpg";
import img5 from "@/assets/chikoo-canopy2.jpg";
import img6 from "@/assets/chikoo-farm.jpg";

const images = [
  { src: img1, alt: "Fresh chikoo harvest pile" },
  { src: img2, alt: "Chikoos on the farm ground" },
  { src: img3, alt: "Chikoo branches with fruit" },
  { src: img4, alt: "Chikoo tree canopy" },
  { src: img5, alt: "Sapota tree full of fruit" },
  { src: img6, alt: "Lush chikoo farm view" },
];

const GallerySection = () => (
  <section id="gallery" className="py-16 md:py-24">
    <div className="container">
      <div className="text-center mb-12">
        <span className="text-primary font-semibold text-sm uppercase tracking-wider">
          Our Farm
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">
          📷 Photo Gallery
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((img) => (
          <div key={img.alt} className="rounded-xl overflow-hidden shadow-md aspect-square">
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
