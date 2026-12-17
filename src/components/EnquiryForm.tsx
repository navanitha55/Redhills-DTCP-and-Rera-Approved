
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const WHATSAPP_NUMBER = "919962619121";

interface EnquiryFormProps {
  className?: string;
  compact?: boolean;
  onSuccess?: () => void;
  extraMessage?: string;
}

const EnquiryForm = ({
  className = "",
  compact = false,
  onSuccess,
  extraMessage,
}: EnquiryFormProps) => {
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    reference: "",
    location: "",
    email: "",
    message: "",
  });

  const handleNumberInput = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setFormData({ ...formData, number: val });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast({
        title: "Name is required",
        variant: "destructive",
      });
      return;
    }

    if (formData.number.length !== 10) {
      toast({
        title: "Valid 10-digit number required",
        variant: "destructive",
      });
      return;
    }

    if (!formData.reference.trim()) {
      toast({
        title: "Reference is required",
        variant: "destructive",
      });
      return;
    }

    if (!formData.location.trim()) {
      toast({
        title: "Location is required",
        variant: "destructive",
      });
      return;
    }

    const message = `🏡 *PLOTZA REDHILLS - NEW ENQUIRY*

*Customer Name:* ${formData.name.trim()}
*Mobile Number:* ${formData.number.trim()}
*Reference:* ${formData.reference.trim()}
*Location:* ${formData.location.trim()}
*Email:* ${formData.email.trim() || "Not provided"}
*Message:* ${formData.message.trim() || "Interested in buying a plot"}

${extraMessage ? `*Additional Details:* ${extraMessage}` : ""}

*Project:* Sumangali Plotza - Redhills
*Source:* Website Enquiry Form

Please contact me for more details.

Thank you!`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    setIsSuccess(true);

    toast({
      title: "Continue on WhatsApp",
      description:
        "Please click Send in WhatsApp to complete your enquiry.",
    });

    setTimeout(() => setIsSuccess(false), 3000);
  };

  if (isSuccess) {
    return (
      <div className={`form-success text-center py-8 ${className}`}>
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-primary" />
        </div>

        <h3 className="font-serif text-xl font-bold text-primary mb-2">
          Continue on WhatsApp
        </h3>

        <p className="text-muted-foreground">
          Please send the prefilled message on WhatsApp to complete your enquiry.
        </p>
      </div>
    );
  }

  return (
    <form
      id="lead-form"
      onSubmit={handleSubmit}
      className={`space-y-4 ${className}`}
    >
      <div className={compact ? "space-y-3" : "space-y-4"}>
        <div>
          <label className="block text-sm font-medium mb-1.5">
            Name *
          </label>

          <Input
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            required
            maxLength={100}
            className="h-11"
          />
        </div>

        <div className={compact ? "" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
          <div>
            <label className="block text-sm font-medium mb-1.5">
              Number *
            </label>

            <Input
              type="tel"
              placeholder="10-digit mobile number"
              value={formData.number}
              onChange={handleNumberInput}
              required
              maxLength={10}
              className="h-11"
              inputMode="numeric"
            />
          </div>

          <div className={compact ? "mt-3" : ""}>
            <label className="block text-sm font-medium mb-1.5">
              Reference *
            </label>

            <Input
              placeholder="How did you hear about us?"
              value={formData.reference}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  reference: e.target.value,
                })
              }
              required
              maxLength={100}
              className="h-11"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Location *
          </label>

          <Input
            placeholder="Your current location"
            value={formData.location}
            onChange={(e) =>
              setFormData({
                ...formData,
                location: e.target.value,
              })
            }
            required
            maxLength={100}
            className="h-11"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Email
          </label>

          <Input
            type="email"
            placeholder="Email address (optional)"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            maxLength={255}
            className="h-11"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Message
          </label>

          <Textarea
            placeholder="Any specific requirements? (optional)"
            value={formData.message}
            onChange={(e) =>
              setFormData({
                ...formData,
                message: e.target.value,
              })
            }
            rows={compact ? 2 : 3}
            maxLength={1000}
          />
        </div>
      </div>

      <Button
        type="submit"
        variant="hero"
        size="lg"
        className="w-full"
      >
        <Send className="mr-2 h-5 w-5" />
        Submit Enquiry
      </Button>
    </form>
  );
};

export default EnquiryForm;