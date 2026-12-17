
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  User,
  Phone,
  MapPin,
  CheckCircle,
  X,
  Send,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.jpg";

const WHATSAPP_NUMBER = "919962619121";
const STORAGE_KEY = "sumangali_enquiry_submitted";

interface FormErrors {
  name?: string;
  number?: string;
}

const GlobalEnquiryPopup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    location: "",
  });

  // Show popup after 5 seconds

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "true") {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Mobile number validation

  const handleNumberInput = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const val = e.target.value
      .replace(/[^0-9]/g, "")
      .slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      number: val,
    }));

    if (val.length === 10) {
      setErrors((prev) => ({
        ...prev,
        number: undefined,
      }));
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  // Validate required fields

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[0-9]{10}$/.test(formData.number)) {
      newErrors.number =
        "Enter a valid 10-digit mobile number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // WhatsApp enquiry

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const message = `🏡 *PLOTZA REDHILLS - NEW ENQUIRY*

*Name:* ${formData.name.trim()}
*Mobile:* ${formData.number.trim()}
*Location:* ${formData.location.trim() || "Not provided"}
*Source:* Website`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors
    }

    setIsSuccess(true);
    setErrors({});

    toast({
      title: "Continue on WhatsApp",
      description:
        "Please click Send in WhatsApp to complete your enquiry.",
    });
  };

  const handleContinue = () => {
    setIsOpen(false);
    setIsSuccess(false);
    navigate("/");
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <DialogContent
        className="sm:max-w-md border-none shadow-2xl p-0 overflow-hidden max-h-[90vh] overflow-y-auto [&>button]:hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
      >

        {/* Custom Close Button */}

        <div className="absolute top-3 right-3 z-50">
          <button
            type="button"
            onClick={handleClose}
            className="bg-white/20 hover:bg-white/40 rounded-full p-1.5 transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4 text-primary-foreground" />
          </button>
        </div>

        {/* Header */}

        <div className="bg-gradient-to-br from-primary via-primary to-secondary p-6 text-center">

          <img
            src={logo}
            alt="Sathya Elite Properties"
            className="w-16 h-16 rounded-xl mx-auto mb-3 object-contain bg-white/90 p-1"
          />

          <DialogHeader className="space-y-1">

            <DialogTitle className="text-xl font-serif text-primary-foreground text-center">
              Enquire Now
            </DialogTitle>

            <DialogDescription className="text-primary-foreground/80 text-sm text-center">
              Get details about DTCP & RERA approved
              premium plots in Redhills
            </DialogDescription>

          </DialogHeader>
        </div>

        {isSuccess ? (

          /* WhatsApp Confirmation */

          <div className="p-6 text-center form-success">

            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>

            <h3 className="font-serif text-xl font-bold text-foreground mb-2">
              Continue on WhatsApp
            </h3>

            <p className="text-muted-foreground mb-4">
              Please click Send in WhatsApp to complete
              your enquiry.
            </p>

            <Button
              type="button"
              variant="hero"
              className="w-full mb-2"
              onClick={() => setIsSuccess(false)}
            >
              Back to Enquiry
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleContinue}
            >
              Continue to Website
            </Button>

          </div>

        ) : (

          /* Simple Enquiry Form */

          <form
            id="global-lead-form"
            onSubmit={handleSubmit}
            className="p-5 space-y-4"
          >

            {/* Name */}

            <div className="space-y-1.5">

              <label
                htmlFor="popup-name"
                className="text-sm font-medium flex items-center gap-1.5"
              >
                <User className="h-4 w-4 text-primary" />
                Your Name *
              </label>

              <Input
                id="popup-name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }));

                  if (e.target.value.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      name: undefined,
                    }));
                  }
                }}
                className={`h-11 border-2 focus:border-primary ${
                  errors.name ? "border-red-500" : ""
                }`}
                maxLength={100}
                autoComplete="name"
                required
              />

              {errors.name && (
                <p className="text-xs text-red-500">
                  {errors.name}
                </p>
              )}

            </div>

            {/* Mobile Number */}

            <div className="space-y-1.5">

              <label
                htmlFor="popup-number"
                className="text-sm font-medium flex items-center gap-1.5"
              >
                <Phone className="h-4 w-4 text-primary" />
                Mobile Number *
              </label>

              <Input
                id="popup-number"
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={formData.number}
                onChange={handleNumberInput}
                className={`h-11 border-2 focus:border-primary ${
                  errors.number ? "border-red-500" : ""
                }`}
                maxLength={10}
                inputMode="numeric"
                autoComplete="tel-national"
                required
              />

              {errors.number && (
                <p className="text-xs text-red-500">
                  {errors.number}
                </p>
              )}

            </div>

            {/* Optional Location */}

            <div className="space-y-1.5">

              <label
                htmlFor="popup-location"
                className="text-sm font-medium flex items-center gap-1.5"
              >
                <MapPin className="h-4 w-4 text-primary" />
                Location (Optional)
              </label>

              <Input
                id="popup-location"
                placeholder="Enter your location"
                value={formData.location}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    location: e.target.value,
                  }))
                }
                className="h-11 border-2 focus:border-primary"
                maxLength={100}
              />

            </div>

            {/* WhatsApp Button */}

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold bg-[#25D366] hover:bg-[#1DA851] text-white"
            >
              <Send className="mr-2 h-5 w-5" />
              Enquire on WhatsApp
            </Button>

            <p className="text-[11px] text-center text-muted-foreground">
              By continuing, you agree to share your
              details with our team for this property enquiry.
              Please click Send in WhatsApp.
            </p>

          </form>

        )}

      </DialogContent>
    </Dialog>
  );
};

export default GlobalEnquiryPopup;
