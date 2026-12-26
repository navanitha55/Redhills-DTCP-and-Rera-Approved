
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  trackWhatsAppClick,
  trackCallClick,
} from "@/lib/tracking";

const WHATSAPP_NUMBER = "919962619121";

const WHATSAPP_MESSAGE =
  "Hi, I'm interested in Plotza Redhills New Year 2027 Special Offer. Please share details.";

const Hero = () => {

  const handleWhatsApp = () => {
    trackWhatsAppClick("hero");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCall = () => {
    trackCallClick("hero");
    window.location.href = "tel:+919962619121";
  };

  return (
    <section id="home" className="bg-white pt-3 pb-4">

      {/* New Year 2027 Video Banner */}

      <div className="relative mx-auto w-[97%] overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0F3D1F]">

        <video
          src="/videos/new-year-banner.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label="Plotza Redhills New Year 2027 Special Offer"
          className="w-full h-auto block"
        />

      </div>

      {/* Contact Buttons */}

      <div className="flex flex-wrap justify-center gap-3 px-4 mt-4">

        <Button
          onClick={handleWhatsApp}
          id="hero-whatsapp-button"
          className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-3 h-auto"
        >
          <MessageCircle className="mr-2 h-5 w-5" />
          WhatsApp Now
        </Button>

        <Button
          onClick={handleCall}
          id="hero-call-button"
          className="bg-[#1A5D2C] hover:bg-[#0F3D1F] text-white rounded-full px-6 py-3 h-auto"
        >
          <Phone className="mr-2 h-5 w-5" />
          Call Now
        </Button>

      </div>

    </section>
  );
};

export default Hero;
