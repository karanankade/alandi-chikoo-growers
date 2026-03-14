import { Download } from "lucide-react";
import posterImg from "@/assets/chikoo-poster.jpg";

const PosterSection = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = posterImg;
    link.download = "Organic-Chikoo-Poster-Rushikesh-Borade.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="poster" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-10">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Share With Friends
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">
            📥 Download Our Poster
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Download and share this poster with your family and friends on WhatsApp!
          </p>
        </div>
        <div className="max-w-sm mx-auto">
          <div className="rounded-xl overflow-hidden shadow-lg mb-5">
            <img
              src={posterImg}
              alt="Organic Chikoo promotional poster"
              className="w-full"
            />
          </div>
          <button
            onClick={handleDownload}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            <Download size={22} /> Download Poster
          </button>
        </div>
      </div>
    </section>
  );
};

export default PosterSection;
