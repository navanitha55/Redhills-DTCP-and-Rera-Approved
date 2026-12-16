
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import {
  trackWhatsAppClick,
  trackCallClick,
} from "@/lib/tracking";

const WHATSAPP_NUMBER = "919962619121";

const WHATSAPP_MESSAGE =
  "Hi, I'm interested in Plotza Redhills Christmas Special Offer. Please share details.";

const Hero = () => {
  const handleWhatsApp = () => {
    trackWhatsAppClick("hero");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      "_blank"
    );
  };

  const handleCall = () => {
    trackCallClick("hero");
    window.location.href = "tel:9962619121";
  };

  return (
    <section id="home" className="bg-white pt-3 pb-4">

      {/* Christmas Banner */}
      <div className="relative mx-auto w-[97%] overflow-hidden rounded-2xl sm:rounded-3xl">

        <img
          src={heroBg}
          alt="Plotza Redhills Christmas Special Offer"
          className="w-full h-auto block"
          fetchPriority="high"
        />

        {/* Banner Booking Button */}
        <button
          onClick={handleWhatsApp}
          aria-label="Book Your Site Visit Now"
          className="absolute cursor-pointer bg-transparent"
          style={{
            left: "12%",
            top: "85%",
            width: "23%",
            height: "12%",
          }}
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
          className="bg-red-600 hover:bg-red-700 text-white rounded-full px-6 py-3 h-auto"
        >
          <Phone className="mr-2 h-5 w-5" />
          Call Now
        </Button>

      </div>

    </section>
  );
};

export default Hero;
