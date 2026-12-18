
import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import {
  CalendarDays,
  User,
  Phone,
  MapPin,
  LayoutGrid,
  ArrowRight,
  X,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const WHATSAPP_NUMBER = "919962619121";

const GlobalEnquiryPopup = () => {
  const { toast } = useToast();

  const [isOpen, setIsOpen] = useState(false);
  const [consent, setConsent] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    location: "",
    date: "",
    plotSize: "",
  });

  useEffect(() => {
    const openEnquiry = () => {
      setIsOpen(true);
    };

    window.addEventListener("open-enquiry", openEnquiry);

    // Automatically open on desktop after 10 seconds
    const timer = window.setTimeout(() => {
      if (window.innerWidth >= 768) {
        setIsOpen(true);
      }
    }, 10000);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("open-enquiry", openEnquiry);
    };
  }, []);

  const today = new Date();

  const minDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.location.trim()) {
      toast({
        title: "Required fields",
        description: "Please enter your name and location.",
        variant: "destructive",
      });
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(formData.number)) {
      toast({
        title: "Invalid Mobile Number",
        description: "Please enter a valid 10-digit mobile number.",
        variant: "destructive",
      });
      return;
    }

    if (!consent) {
      toast({
        title: "Consent Required",
        description: "Please accept the Privacy Policy.",
        variant: "destructive",
      });
      return;
    }

    const message = `🏡 *PLOTZA REDHILLS - SITE VISIT BOOKING*

*Name:* ${formData.name.trim()}
*Mobile:* ${formData.number}
*Location:* ${formData.location.trim()}
*Preferred Date:* ${formData.date || "Not specified"}
*Preferred Plot Size:* ${formData.plotSize || "Not specified"}

*Source:* Website - Site Visit Form

I would like to book a site visit. Please contact me.`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    toast({
      title: "Continue on WhatsApp",
      description: "Please click Send in WhatsApp to complete your enquiry.",
    });

    setIsOpen(false);
  };

  const inputClass =
    "w-full h-10 border border-gray-300 rounded-lg bg-white text-gray-900 text-xs focus:outline-none focus:border-[#1A5D2C] focus:ring-1 focus:ring-[#1A5D2C]";

  return (
    <>
      {/* Floating Phone Button */}

      <a
        href="tel:+919962619121"
        aria-label="Call Sathya Elite Properties"
        title="Call Now"
        className="fixed left-4 bottom-24
         md:bottom-8 z-[100] w-12 h-12 md:w-14 md:h-14 bg-[#1A5D2C] hover:bg-[#0F3D1F] text-white rounded-full shadow-xl flex items-center justify-center transition-transform hover:scale-110"
      >
        <Phone className="w-6 h-6" />
      </a>

      {/* Minimized Book Site Visit Button */}

      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed left-20 bottom-24 md:bottom-8 z-[100] bg-[#1A5D2C] hover:bg-[#0F3D1F] text-white rounded-full shadow-xl px-4 py-3 flex items-center gap-2 text-sm font-semibold"
        >
          <CalendarDays className="w-5 h-5" />
          Book Site Visit
        </button>
      )}

      {/* Floating Site Visit Form */}

      {isOpen && (
        <section
          aria-label="Book Your Site Visit"
          className="fixed left-3 md:left-20 bottom-40 md:bottom-8 z-[110] w-[calc(100%-24px)] max-w-[380px] max-h-[70vh] overflow-y-auto bg-white border border-gray-200 rounded-2xl shadow-2xl"
        >
          {/* Header */}

          <div className="bg-gradient-to-r from-[#0F3D1F] to-[#1A5D2C] text-white px-4 py-3 flex items-center justify-between rounded-t-2xl">

            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5" />

              <h3 className="text-lg font-bold">
                Book Your Site Visit
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close form"
              className="p-1 rounded-full hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </button>

          </div>

          {/* Form */}

          <form
            id="global-lead-form"
            onSubmit={handleSubmit}
            className="p-4 space-y-3"
          >

            <div className="grid grid-cols-2 gap-2">

              {/* Customer Name */}

              <div className="relative">
                <User className="absolute left-2.5 top-3 w-4 h-4 text-gray-500" />

                <input
                  type="text"
                  placeholder="Your Name *"
                  aria-label="Your Name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  required
                  maxLength={100}
                  className={`${inputClass} pl-8 pr-2`}
                />
              </div>

              {/* Mobile Number */}

              <div className="relative">
                <Phone className="absolute left-2.5 top-3 w-4 h-4 text-gray-500" />

                <input
                  type="tel"
                  placeholder="Mobile Number *"
                  aria-label="Mobile Number"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  value={formData.number}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      number: e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10),
                    }))
                  }
                  required
                  className={`${inputClass} pl-8 pr-2`}
                />
              </div>

              {/* Location */}

              <div className="relative">
                <MapPin className="absolute left-2.5 top-3 w-4 h-4 text-gray-500" />

                <input
                  type="text"
                  placeholder="Your Location *"
                  aria-label="Your Location"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      location: e.target.value,
                    }))
                  }
                  required
                  maxLength={100}
                  className={`${inputClass} pl-8 pr-2`}
                />
              </div>

              {/* Preferred Date */}

              <div className="relative">
                <input
                  type={formData.date ? "date" : "text"}
                  placeholder="Preferred Date"
                  aria-label="Preferred Date"
                  onFocus={(e) => {
                    e.currentTarget.type = "date";
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.value) {
                      e.currentTarget.type = "text";
                    }
                  }}
                  min={minDate}
                  value={formData.date}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      date: e.target.value,
                    }))
                  }
                  className={`${inputClass} px-2`}
                />
              </div>

            </div>

            {/* Preferred Plot Size */}

            <div className="relative">

              <LayoutGrid className="absolute left-3 top-3 w-4 h-4 text-gray-500" />

              <select
                aria-label="Preferred Plot Size"
                value={formData.plotSize}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    plotSize: e.target.value,
                  }))
                }
                className={`${inputClass} pl-9 pr-3`}
              >
                <option value="">
                  Preferred Plot Size
                </option>

                <option value="700 - 1000 Sq.ft">
                  700 - 1000 Sq.ft
                </option>

                <option value="1000 - 1500 Sq.ft">
                  1000 - 1500 Sq.ft
                </option>

                <option value="1500 - 2000 Sq.ft">
                  1500 - 2000 Sq.ft
                </option>

                <option value="Above 2000 Sq.ft">
                  Above 2000 Sq.ft
                </option>

              </select>

            </div>

            {/* Privacy Policy Consent */}

            <div className="flex items-start gap-2 px-1">

              <input
                id="site-visit-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) =>
                  setConsent(e.target.checked)
                }
                required
                className="w-4 h-4 mt-0.5 shrink-0 accent-[#1A5D2C]"
              />

              <label
                htmlFor="site-visit-consent"
                className="text-[11px] leading-relaxed text-gray-700"
              >
                I agree to the{" "}

                <a
                  href="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A5D2C] font-semibold underline"
                >
                  Privacy Policy
                </a>

                {" "}and consent to be contacted by Sathya
                Elite Properties regarding my property enquiry.
              </label>

            </div>

            {/* Booking Button */}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#1A5D2C] to-[#0F3D1F] hover:from-[#0F3D1F] hover:to-red-800 text-white py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-md"
            >
              Book My Site Visit Now

              <ArrowRight className="w-5 h-5" />
            </button>

          </form>

        </section>
      )}
    </>
  );
};

export default GlobalEnquiryPopup;
