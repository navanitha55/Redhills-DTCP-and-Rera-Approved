import { useState } from "react";
import { Play, X, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIAL_VIDEOS } from "@/config/siteConfig";

const VideoTestimonials = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const next = () => setCarouselIndex((i) => (i + 1) % TESTIMONIAL_VIDEOS.length);
  const prev = () => setCarouselIndex((i) => (i - 1 + TESTIMONIAL_VIDEOS.length) % TESTIMONIAL_VIDEOS.length);

  return (
    <section id="video-testimonials" className="section-padding bg-card">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">🎥 Video Testimonials</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            Hear From Our Happy Customers
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real stories from real plot owners at Sumangali Plotza
          </p>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIAL_VIDEOS.map((t, i) => (
            <VideoCard key={i} t={t} onPlay={() => setActiveIndex(i)} />
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden relative">
          <VideoCard t={TESTIMONIAL_VIDEOS[carouselIndex]} onPlay={() => setActiveIndex(carouselIndex)} />
          <div className="flex items-center justify-between mt-4">
            <button onClick={prev} aria-label="Previous" className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-card">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIAL_VIDEOS.map((_, i) => (
                <span key={i} className={`w-2 h-2 rounded-full ${i === carouselIndex ? "bg-accent" : "bg-muted-foreground/30"}`} />
              ))}
            </div>
            <button onClick={next} aria-label="Next" className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-card">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Lightbox */}
        {activeIndex !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setActiveIndex(null)}>
            <button className="absolute top-4 right-4 p-2 text-white" onClick={() => setActiveIndex(null)}>
              <X className="h-8 w-8" />
            </button>
            <video
              src={TESTIMONIAL_VIDEOS[activeIndex].video}
              controls
              autoPlay
              playsInline
              className="max-w-full max-h-[85vh] rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    </section>
  );
};

const VideoCard = ({ t, onPlay }: { t: typeof TESTIMONIAL_VIDEOS[number]; onPlay: () => void }) => (
  <div className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift border border-border">
    <div className="relative aspect-[4/5] bg-secondary group cursor-pointer" onClick={onPlay}>
      <video
  src={`${t.video}#t=1`}
  muted
  playsInline
  preload="auto"
  className="absolute inset-0 w-full h-full object-cover"
/>
<div className="absolute inset-0 bg-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-accent/95 flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
          <Play className="h-7 w-7 text-accent-foreground ml-1" fill="currentColor" />
        </div>
      </div>
    </div>
    <div className="p-5">
      <div className="flex gap-1 mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-accent text-accent" />
        ))}
      </div>
      <h4 className="font-semibold text-foreground">{t.name}</h4>
      {t.location && <p className="text-xs text-muted-foreground mb-2">{t.location}</p>}
      <p className="text-sm text-muted-foreground italic">"{t.review}"</p>
    </div>
  </div>
);

export default VideoTestimonials;
