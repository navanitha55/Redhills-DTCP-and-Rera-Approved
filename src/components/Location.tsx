import { MapPin, Building2, GraduationCap, Car, Factory, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const locations = [
  {
    icon: GraduationCap,
    name: "Velammal International School",
    distance: "1.5 Km",
  },
  {
    icon: Factory,
    name: "Mahindra World City IT Park",
    distance: "3 Km",
  },
  {
    icon: Car,
    name: "Ennore Bangalore Bypass Road",
    distance: "300 Metres",
  },
  {
    icon: Building2,
    name: "Great Sri City Sipcot",
    distance: "20 Min Drive",
  },
];

const schools = [
  "Velammal International School",
  "Sri Devi College",
  "Don Bosco High School",
  "RMKV College",
  "TJS College",
  "JNN Institute",
];

const Location = () => {
  return (
    <section id="location" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">
            Strategic Location
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            Prime Connectivity
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Strategically located with excellent connectivity to major landmarks, 
            schools, and IT corridors
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* LEFT — Location Details */}
          <div className="space-y-6 order-2 lg:order-1">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
                Distance to Key Landmarks
              </h3>
              <p className="text-muted-foreground text-sm">
                Everything you need within minutes of your doorstep.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {locations.map((location) => (
                <div
                  key={location.name}
                  className="flex items-center gap-4 bg-card rounded-xl p-4 shadow-soft hover-lift border border-border/50"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <location.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground text-sm leading-tight">{location.name}</h4>
                    <span className="text-accent font-semibold text-sm">{location.distance}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Schools & Colleges */}
            <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50">
              <h3 className="font-serif text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Schools & Colleges Nearby
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {schools.map((school) => (
                  <div
                    key={school}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                    <span className="truncate">{school}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlight */}
            <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-primary-foreground">
              <h3 className="font-bold text-lg mb-2">
                🎯 Excellent Chennai Connectivity
              </h3>
              <p className="text-primary-foreground/90 text-sm">
                Direct access to bypass road. Layout situated on Neduvarambakkam main road.
              </p>
            </div>
          </div>

          {/* RIGHT — Google Map */}
          <div className="lg:sticky lg:top-24 order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated h-[600px] sm:h-[500px] lg:h-[600px]">
              <iframe
  title="Sathya Elite Properties - Sumangali Plotza Site Location"
  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5058.369483565949!2d80.16363280074201!3d13.272461390064906!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a527f0060ed0909%3A0xc0c602ab583aa737!2sSathya%20Elite%20Sumagali%20Plotza!5e0!3m2!1sen!2sus!4v1797490691261!5m2!1sen!2sus"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
  className="absolute inset-0 w-full h-full"
/>
            </div>
            <Button
  variant="hero"
  className="w-full mt-4"
  onClick={() =>
    window.open(
      "https://www.google.com/maps?cid=13890802879317780279",
      "_blank",
      "noopener,noreferrer"
    )
  }
>
  <MapPin className="mr-2 h-5 w-5" />
  Open in Google Maps
  <ArrowUpRight className="ml-2 h-4 w-4" />
</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
