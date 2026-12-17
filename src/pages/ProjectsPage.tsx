import { useState, useEffect, useCallback } from "react";
import { plots, type PlotData } from "@/data/plotsData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Download, CalendarIcon, Clock, CheckCircle, Loader2, Upload, FileText, CreditCard, User, Phone, MapPin, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import paymentQR from "@/assets/payment-qr.jpg";
import companyLogo from "@/assets/company-logo.jpeg";
import { downloadBrochure } from "@/lib/downloadBrochure";

const SITE_VISIT_SHEET_URL = "https://docs.google.com/spreadsheets/d/1mJM0EeDXkgjX1aJf0DhC-XHizb9SdegiaRqThEtWg1c/edit?usp=sharing";
const HOLD_DURATION = 48 * 60 * 60 * 1000;
const ONLINE_ADVANCE = 25000;
const OFFICE_ADVANCE = 100000;

const OfferBanner = ({ compact = false }: { compact?: boolean }) => (
  <div className="bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 border-2 border-accent/40 rounded-xl p-4 text-center space-y-2">
    <div className="flex items-center justify-center gap-2">
      <span className="text-accent text-lg">🎉</span>
      <h4 className={cn("font-serif font-bold text-accent", compact ? "text-sm" : "text-base")}>SPECIAL BOOKING OFFER</h4>
      <span className="text-accent text-lg">🎉</span>
    </div>
    <div className={cn("grid grid-cols-2 gap-3", compact && "gap-2")}>
      <div className="bg-card rounded-lg p-3 border border-accent/20">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Online Booking</p>
        <p className={cn("font-bold text-accent", compact ? "text-base" : "text-lg")}>Min ₹25,000</p>
        <p className="text-[10px] text-muted-foreground">Advance Only</p>
      </div>
      <div className="bg-card rounded-lg p-3 border border-border">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Direct Office</p>
        <p className={cn("font-bold text-foreground", compact ? "text-base" : "text-lg")}>Min ₹1,00,000</p>
        <p className="text-[10px] text-muted-foreground">Advance Required</p>
      </div>
    </div>
  </div>
);

interface HoldData {
  plotId: string;
  expiresAt: number;
  customerName: string;
  customerPhone: string;
}

const getHolds = (): HoldData[] => {
  try { return JSON.parse(localStorage.getItem("plotHolds") || "[]"); } catch { return []; }
};
const saveHolds = (h: HoldData[]) => localStorage.setItem("plotHolds", JSON.stringify(h));

const ProjectsPage = () => {
  const { toast } = useToast();
  const [selectedPlot, setSelectedPlot] = useState<PlotData | null>(null);
  const [showSiteVisit, setShowSiteVisit] = useState(false);
  const [showBookNow, setShowBookNow] = useState(false);
  const [showStatusPopup, setShowStatusPopup] = useState<PlotData | null>(null);
  const [holds, setHolds] = useState<HoldData[]>(getHolds);
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const current = getHolds();
      const valid = current.filter(r => r.expiresAt > now);
      if (valid.length !== current.length) {
        saveHolds(valid);
        setHolds(valid);
      }
      setTick(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getEffectiveStatus = useCallback((plot: PlotData): PlotData["status"] => {
    if (plot.status === "booked" || plot.status === "registered") return plot.status;
    const hold = holds.find(r => r.plotId === plot.id);
    if (hold && hold.expiresAt > Date.now()) return "reserved";
    return "available";
  }, [holds]);

  const getHoldTimeRemaining = (plotId: string) => {
    const hold = holds.find(r => r.plotId === plotId);
    if (!hold) return null;
    const diff = hold.expiresAt - Date.now();
    if (diff <= 0) return null;
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    return `${hrs}h ${mins}m`;
  };

  const getHoldData = (plotId: string): HoldData | undefined => {
    return holds.find(r => r.plotId === plotId && r.expiresAt > Date.now());
  };

  const handlePlotClick = (plot: PlotData) => {
    const status = getEffectiveStatus(plot);
    if (status === "available") {
      setSelectedPlot(plot);
    } else {
      setShowStatusPopup(plot);
    }
  };

  const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    available: { bg: "bg-emerald-500 hover:bg-emerald-400", text: "text-white", label: "Available" },
    reserved: { bg: "bg-orange-400", text: "text-white", label: "On Hold" },
    booked: { bg: "bg-sky-400", text: "text-white", label: "Booked" },
    registered: { bg: "bg-red-500", text: "text-white", label: "Registered" },
  };

  // length and breadth now come directly from plot data

  const rows: PlotData[][] = [];
  const perRow = 12;
  for (let i = 0; i < plots.length; i += perRow) {
    rows.push(plots.slice(i, i + perRow));
  }

  const maskPhone = (phone: string) => "******" + phone.slice(-4);

  return (
    <>
      {/* Banner */}
      <section className="relative bg-primary py-16 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary opacity-90" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3">
            Select Your <span className="text-accent">Dream Plot</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-4">
            116 Premium DTCP & RERA Approved Plots — Theatre-Style Selection
          </p>
          <p className="text-accent font-serif text-xl italic">"Secure Your Future with Sumangali Plotza"</p>
        </div>
      </section>

      {/* Legend */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {Object.entries(statusConfig).map(([key, cfg]) => (
              <div key={key} className="flex items-center gap-2 text-sm">
                <span className={`w-5 h-5 rounded ${cfg.bg.split(" ")[0]} inline-block`} />
                <span className="text-foreground font-medium">{cfg.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theatre Grid */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <div className="mx-auto max-w-md h-2 rounded-full bg-gradient-to-r from-transparent via-accent to-transparent mb-2" />
            <p className="text-xs text-muted-foreground uppercase tracking-widest">Main Road Facing</p>
          </div>

          <div className="space-y-2 max-w-5xl mx-auto">
            {rows.map((row, ri) => (
              <div key={ri} className="flex justify-center gap-1.5 md:gap-2">
                {row.map((plot) => {
                  const effStatus = getEffectiveStatus(plot);
                  const cfg = statusConfig[effStatus];
                  const holdTime = getHoldTimeRemaining(plot.id);

                  return (
                    <button
                      key={plot.id}
                      onClick={() => handlePlotClick(plot)}
                      className={cn(
                        "relative w-10 h-10 md:w-12 md:h-12 rounded-md text-[10px] md:text-xs font-bold transition-all duration-200 flex flex-col items-center justify-center cursor-pointer",
                        cfg.bg, cfg.text,
                        "shadow-sm hover:shadow-md hover:scale-110 active:scale-95"
                      )}
                      title={`${plot.plotNo} — ${plot.area} sqft — ${effStatus}`}
                    >
                      <span>{plot.id}</span>
                      {holdTime && (
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-foreground/80 text-background text-[6px] px-1 rounded whitespace-nowrap">
                          {holdTime}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm">
            <div className="text-center">
              <span className="text-2xl font-bold text-primary">{plots.filter(p => getEffectiveStatus(p) === "available").length}</span>
              <p className="text-muted-foreground">Available</p>
            </div>
            <div className="text-center">
              <span className="text-2xl font-bold text-sky-500">{plots.filter(p => getEffectiveStatus(p) === "booked").length}</span>
              <p className="text-muted-foreground">Booked</p>
            </div>
            <div className="text-center">
              <span className="text-2xl font-bold text-red-500">{plots.filter(p => getEffectiveStatus(p) === "registered").length}</span>
              <p className="text-muted-foreground">Registered</p>
            </div>
            <div className="text-center">
              <span className="text-2xl font-bold text-orange-400">{holds.filter(r => r.expiresAt > Date.now()).length}</span>
              <p className="text-muted-foreground">On Hold</p>
            </div>
          </div>

          {/* Download Brochure */}
          <div className="text-center mt-10">
            <Button variant="hero" size="lg" onClick={() => downloadBrochure()}>
              <Download className="mr-2 h-5 w-5" /> Download Brochure
            </Button>
          </div>
        </div>
      </section>

      {/* Available Plot Detail Modal */}
      <Dialog open={!!selectedPlot && !showSiteVisit && !showBookNow} onOpenChange={(open) => !open && setSelectedPlot(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          {selectedPlot && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-primary flex items-center gap-2">
                  {selectedPlot.plotNo}
                  {selectedPlot.corner && <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">Corner</span>}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {/* Plot Info Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Length", value: `${selectedPlot.length} ft` },
                    { label: "Breadth", value: `${selectedPlot.breadth} ft` },
                    { label: "Total Area", value: `${selectedPlot.area} sq.ft` },
                    { label: "Facing", value: selectedPlot.facing },
                    { label: "Price/sq.ft", value: `₹${selectedPlot.pricePerSqft.toLocaleString("en-IN")}` },
                    { label: "Total Price", value: `₹${selectedPlot.totalAmount.toLocaleString("en-IN")}` },
                  ].map(item => (
                    <div key={item.label} className="bg-muted/60 rounded-xl p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">{item.label}</p>
                      <p className="font-bold text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Offer Banner */}
                <OfferBanner compact />

                {/* Quotation Breakdown */}
                <QuotationCard plot={selectedPlot} />

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => setShowSiteVisit(true)}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" /> Book Site Visit
                  </Button>
                  <Button variant="hero" onClick={() => setShowBookNow(true)}>
                    <CreditCard className="mr-2 h-4 w-4" /> Book Now
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Booked / Reserved / Registered Plot Status Popup */}
      <Dialog open={!!showStatusPopup} onOpenChange={(open) => !open && setShowStatusPopup(null)}>
        <DialogContent className="max-w-md">
          {showStatusPopup && (() => {
            const effStatus = getEffectiveStatus(showStatusPopup);
            const cfg = statusConfig[effStatus];
            const holdData = getHoldData(showStatusPopup.id);
            const holdTime = getHoldTimeRemaining(showStatusPopup.id);

            // For booked/registered we show placeholder data
            const customerName = holdData?.customerName || "Customer";
            const customerPhone = holdData?.customerPhone || "0000000000";

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl text-primary flex items-center gap-3">
                    {showStatusPopup.plotNo}
                    <span className={`${cfg.bg.split(" ")[0]} ${cfg.text} px-3 py-1 rounded-full text-xs font-semibold`}>
                      {cfg.label}
                    </span>
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  {/* Customer Card */}
                  <div className="bg-muted/40 rounded-xl p-5 space-y-3">
                    <h4 className="font-semibold text-sm text-primary flex items-center gap-2">
                      <User className="h-4 w-4" /> Customer Details
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-[11px] text-muted-foreground">Customer Name</p>
                        <p className="font-semibold text-foreground">{customerName}</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-muted-foreground">Phone</p>
                        <p className="font-semibold text-foreground flex items-center gap-1">
                          <Phone className="h-3 w-3" /> {maskPhone(customerPhone)}
                        </p>
                      </div>
                    </div>
                    {holdTime && (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-center">
                        <p className="text-xs text-orange-600 font-medium">Hold Time Remaining</p>
                        <p className="text-lg font-bold text-orange-500">{holdTime}</p>
                      </div>
                    )}
                  </div>

                  {/* Plot Info */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Plot Number", value: showStatusPopup.plotNo },
                      { label: "Plot Size", value: `${showStatusPopup.area} sq.ft` },
                      { label: "Facing", value: showStatusPopup.facing },
                      { label: "Project", value: "Sumangali Plotza" },
                    ].map(item => (
                      <div key={item.label} className="bg-muted/60 rounded-xl p-3 text-center">
                        <p className="text-[11px] text-muted-foreground">{item.label}</p>
                        <p className="font-bold text-foreground">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Quotation */}
                  <QuotationCard plot={showStatusPopup} />
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* Site Visit Modal */}
      <Dialog open={showSiteVisit} onOpenChange={(open) => { if (!open) setShowSiteVisit(false); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl text-primary">
              Book Site Visit — {selectedPlot?.plotNo}
            </DialogTitle>
          </DialogHeader>
          <SiteVisitForm
            plotNo={selectedPlot?.plotNo || ""}
            onSuccess={() => {
              setShowSiteVisit(false);
              setSelectedPlot(null);
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Book Now Modal */}
      <Dialog open={showBookNow} onOpenChange={(open) => { if (!open) setShowBookNow(false); }}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl text-primary">
              Book Now — {selectedPlot?.plotNo}
            </DialogTitle>
          </DialogHeader>
          {selectedPlot && (
            <BookNowForm
              plot={selectedPlot}
              onSuccess={(name, phone) => {
                const newHold: HoldData = {
                  plotId: selectedPlot.id,
                  expiresAt: Date.now() + HOLD_DURATION,
                  customerName: name,
                  customerPhone: phone,
                };
                const updated = [...getHolds().filter(h => h.plotId !== selectedPlot.id), newHold];
                saveHolds(updated);
                setHolds(updated);
                setShowBookNow(false);
                setSelectedPlot(null);
                toast({
                  title: "🟠 Plot On Hold (2 Days)",
                  description: "Your plot is held for 48 hours. Our team will verify your payment.",
                });
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

/* ---- Quotation Card ---- */
const QuotationCard = ({ plot }: { plot: PlotData }) => {
  const total = plot.totalAmount;
  const stamp = Math.round(total * 0.07);
  const online = Math.round(total * 0.02);
  const docFee = 20000;
  const estimated = total + stamp + online + docFee;

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <div className="bg-primary/10 px-4 py-2">
        <h4 className="font-semibold text-sm text-primary flex items-center gap-2">
          <IndianRupee className="h-4 w-4" /> Quotation Details
        </h4>
      </div>
      <div className="p-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Plot Number</span>
          <span className="font-semibold">{plot.plotNo}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Price Per Sq.ft</span>
          <span className="font-semibold">₹1,999</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Total Plot Size</span>
          <span className="font-semibold">{plot.area} sq.ft</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Land Amount</span>
          <span className="font-semibold">₹{total.toLocaleString("en-IN")}</span>
        </div>
        <div className="border-t border-border pt-2 mt-2">
          <p className="text-xs text-muted-foreground font-semibold mb-1">Registration Charges (Approx.)</p>
          <div className="flex justify-between"><span className="text-muted-foreground">Stamp Paper 7%</span><span>₹{stamp.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Online Fees 2%</span><span>₹{online.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Advocate & Document</span><span>₹20,000</span></div>
        </div>
        <div className="border-t-2 border-accent pt-2 flex justify-between font-bold text-primary">
          <span>Estimated Total</span>
          <span>₹{estimated.toLocaleString("en-IN")}</span>
        </div>
      </div>
    </div>
  );
};

/* ---- Site Visit Form ---- */

/* ---- Site Visit Form ---- */

interface SiteVisitFormProps {
  plotNo: string;
  onSuccess: () => void;
}

const SiteVisitForm = ({
  plotNo,
  onSuccess,
}: SiteVisitFormProps) => {
  const { toast } = useToast();

  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [success, setSuccess] = useState(false);

  const slots = [
    "Morning (9AM–12PM)",
    "Afternoon (12PM–3PM)",
    "Evening (3PM–6PM)",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !/^[0-9]{10}$/.test(phone) ||
      !date ||
      !timeSlot
    ) {
      toast({
        title: "Please fill all fields correctly",
        variant: "destructive",
      });
      return;
    }

    const dayName = date.toLocaleDateString(
      "en-US",
      { weekday: "long" }
    );

    const message = `🏡 *PLOTZA REDHILLS - SITE VISIT REQUEST*

*Name:* ${name.trim()}
*Mobile:* ${phone}
*Plot No:* ${plotNo}
*Date:* ${format(date, "dd/MM/yyyy")} (${dayName})
*Time Slot:* ${timeSlot}
*Source:* Website`;

    const whatsappURL =
      `https://wa.me/919962619121?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    setSuccess(true);

    toast({
      title: "Continue on WhatsApp",
      description:
        "Please click Send to complete your site visit request.",
    });
  };

  if (success) {
    return (
      <div className="text-center py-6 space-y-4">

        <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto" />

        <h3 className="font-serif text-lg font-bold text-primary">
          Continue on WhatsApp
        </h3>

        <p className="text-muted-foreground">
          Please click Send in WhatsApp to complete
          your site visit request.
        </p>

        <OfferBanner compact />

        <Button
          variant="outline"
          className="w-full"
          onClick={() => setSuccess(false)}
        >
          Back to Form
        </Button>

        <Button
          variant="outline"
          className="w-full"
          onClick={onSuccess}
        >
          Close
        </Button>

      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >

      {/* Plot Number */}

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Plot Number
        </label>

        <Input
          value={plotNo}
          disabled
          className="bg-muted/50"
        />
      </div>

      {/* Customer Name */}

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Name *
        </label>

        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          maxLength={100}
          required
        />
      </div>

      {/* Mobile Number */}

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Phone Number *
        </label>

        <Input
          type="tel"
          value={phone}
          onChange={(e) =>
            setPhone(
              e.target.value
                .replace(/[^0-9]/g, "")
                .slice(0, 10)
            )
          }
          placeholder="10-digit number"
          maxLength={10}
          inputMode="numeric"
          required
        />
      </div>

      {/* Date Picker */}

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Select Date *
        </label>

        <Popover>
          <PopoverTrigger asChild>

            <Button
              type="button"
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
            >

              <CalendarIcon className="mr-2 h-4 w-4" />

              {date ? (
                <>
                  {format(date, "PPP")}

                  <span className="ml-1 text-accent font-semibold">
                    (
                    {date.toLocaleDateString(
                      "en-US",
                      { weekday: "long" }
                    )}
                    )
                  </span>
                </>
              ) : (
                "Pick a date"
              )}

            </Button>

          </PopoverTrigger>

          <PopoverContent
            className="w-auto p-0"
            align="start"
          >

            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(d) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return d < today;
              }}
              initialFocus
              className="p-3 pointer-events-auto"
            />

          </PopoverContent>
        </Popover>
      </div>

      {/* Time Slot */}

      <div>
        <label className="block text-sm font-medium mb-1.5">
          Time Slot *
        </label>

        <div className="grid grid-cols-3 gap-2">

          {slots.map((slot) => (

            <button
              key={slot}
              type="button"
              onClick={() => setTimeSlot(slot)}
              className={cn(
                "p-2 rounded-lg border text-xs font-medium transition-all",
                timeSlot === slot
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border hover:border-primary/50"
              )}
            >

              <Clock className="h-3 w-3 mx-auto mb-1" />

              {slot.split(" ")[0]}

            </button>

          ))}

        </div>
      </div>

      {/* Confirm Site Visit */}

      <Button
        type="submit"
        variant="hero"
        className="w-full"
      >
        Confirm Site Visit
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        Your site visit details will open in WhatsApp.
        Please click Send to complete your request.
      </p>

    </form>
  );
};



/* ---- Book Now Form ---- */

interface BookNowFormProps {
  plot: PlotData;
  onSuccess: (name: string, phone: string) => void;
}

const BookNowForm = ({
  plot,
  onSuccess,
}: BookNowFormProps) => {
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] =
    useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [paidAmount, setPaidAmount] = useState("");
  const [receiptFile, setReceiptFile] =
    useState<File | null>(null);

  const [receiptDate, setReceiptDate] = useState("");
  const [isReady, setIsReady] = useState(false);

  const WHATSAPP_NUMBER = "919962619121";

  const totalAmount = plot.totalAmount;
  const paidNum = Number(paidAmount) || 0;

  const remainingAmount = Math.max(
    0,
    ONLINE_ADVANCE - paidNum
  );

  const landBalance = Math.max(
    0,
    totalAmount - paidNum
  );

  const money = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  /* Payment Screenshot Upload */

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Please select an image",
        variant: "destructive",
      });
      return;
    }

    setScreenshot(file);

    const reader = new FileReader();

    reader.onloadend = () => {
      setScreenshotPreview(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  /* Generate PNG Receipt */

  const generateReceiptImage = async (
    dateText: string
  ): Promise<File> => {

    const canvas = document.createElement("canvas");

    canvas.width = 900;
    canvas.height = 1100;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("Unable to generate receipt");
    }

    // Background

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 900, 1100);

    // Header

    ctx.fillStyle = "#a61919";
    ctx.fillRect(0, 0, 900, 235);

    // Company Logo

    const img = new Image();

    await new Promise<void>((resolve) => {
      img.onload = () => {
        const scale = Math.min(
          160 / img.width,
          90 / img.height
        );

        const w = img.width * scale;
        const h = img.height * scale;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(355, 15, 190, 105);

        ctx.drawImage(
          img,
          450 - w / 2,
          67 - h / 2,
          w,
          h
        );

        resolve();
      };

      img.onerror = () => resolve();
      img.src = companyLogo;
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";

    ctx.font = "bold 32px Arial";

    ctx.fillText(
      "SATHYA ELITE PROPERTIES",
      450,
      155
    );

    ctx.font = "24px Arial";

    ctx.fillText(
      "PLOTZA - REDHILLS",
      450,
      190
    );

    ctx.font = "bold 18px Arial";

    ctx.fillText(
      "PROVISIONAL BOOKING RECEIPT",
      450,
      218
    );

    // Amount Box

    ctx.fillStyle = "#f0fdf4";
    ctx.fillRect(45, 260, 810, 170);

    ctx.fillStyle = "#64748b";
    ctx.font = "23px Arial";

    ctx.fillText(
      "Customer Reported Payment",
      450,
      300
    );

    ctx.fillStyle = "#15803d";
    ctx.font = "bold 60px Arial";

    ctx.fillText(
      money(paidNum),
      450,
      365
    );

    ctx.fillStyle = "#b45309";
    ctx.font = "bold 22px Arial";

    ctx.fillText(
      "VERIFICATION PENDING",
      450,
      405
    );

    // Customer Details

    const rows = [
      ["Customer Name", name.trim()],
      ["Mobile Number", phone.trim()],
      ["Plot Number", plot.plotNo],
      ["Plot Size", `${plot.area} Sq.ft`],
      ["Receipt Date", dateText],
      ["Booking Type", "Online"],
      ["Minimum Advance", money(ONLINE_ADVANCE)],
      ["Reported Amount Paid", money(paidNum)],
      ["Advance Balance", money(remainingAmount)],
      ["Land Balance (Approx.)", money(landBalance)],
    ];

    let y = 480;

    rows.forEach(([label, value]) => {
      ctx.textAlign = "left";
      ctx.fillStyle = "#64748b";
      ctx.font = "22px Arial";

      ctx.fillText(label, 55, y, 340);

      ctx.textAlign = "right";
      ctx.fillStyle = "#111827";
      ctx.font = "bold 22px Arial";

      ctx.fillText(
        String(value),
        845,
        y,
        430
      );

      ctx.strokeStyle = "#e5e7eb";
      ctx.beginPath();
      ctx.moveTo(55, y + 15);
      ctx.lineTo(845, y + 15);
      ctx.stroke();

      y += 47;
    });

    // Footer

    ctx.textAlign = "center";
    ctx.fillStyle = "#b45309";
    ctx.font = "bold 20px Arial";

    ctx.fillText(
      "Payment and booking are subject to verification.",
      450,
      985
    );

    ctx.fillStyle = "#64748b";
    ctx.font = "18px Arial";

    ctx.fillText(
      "This is not proof of verified payment.",
      450,
      1018
    );

    ctx.fillText(
      "Contact: +91 9962619121",
      450,
      1055
    );

    return new Promise<File>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error("Receipt generation failed"));
          return;
        }

        resolve(
          new File(
            [blob],
            `Plotza_Receipt_${plot.plotNo}.png`,
            { type: "image/png" }
          )
        );
      }, "image/png");
    });
  };

  /* Download PNG Receipt */

  const downloadImage = (file: File) => {
    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  };

  /* Download PDF Receipt */

  const downloadPDF = async (file: File) => {
    const imageData = await new Promise<string>(
      (resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () =>
          resolve(reader.result as string);

        reader.onerror = reject;

        reader.readAsDataURL(file);
      }
    );

    const doc = new jsPDF();

    doc.addImage(
      imageData,
      "PNG",
      10,
      10,
      190,
      232.22
    );

    doc.save(
      `Plotza_Receipt_${plot.plotNo}.pdf`
    );
  };

  /* WhatsApp Message */

  const getWhatsAppMessage = () => {
    return `🏡 *PLOTZA REDHILLS - BOOKING REQUEST*

*Name:* ${name.trim()}
*Mobile:* ${phone.trim()}
*Plot No:* ${plot.plotNo}
*Area:* ${plot.area} Sq.ft
*Amount Paid (Reported):* ${money(paidNum)}
*Receipt Date:* ${receiptDate}
*Payment Status:* Verification Pending
*Source:* Website

Payment screenshot and receipt will be shared separately.`;
  };

  /* Open WhatsApp */

  const openWhatsApp = () => {
    const message = getWhatsAppMessage();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* Share Receipt and Screenshot */

  const sharePaymentFiles = async () => {
    if (!receiptFile || !screenshot) return;

    const files = [
      receiptFile,
      screenshot,
    ];

    try {
      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files })
      ) {
        await navigator.share({
          files,
          title: "Plotza Booking Request",
          text: getWhatsAppMessage(),
        });
      } else {
        downloadImage(receiptFile);

        toast({
          title: "Manual sharing required",
          description:
            "Open WhatsApp and attach the receipt and original payment screenshot.",
        });
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        return;
      }

      toast({
        title: "Unable to share files",
        description:
          "Please attach the receipt and screenshot manually in WhatsApp.",
        variant: "destructive",
      });
    }
  };

  /* Submit Booking Request */

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !/^[0-9]{10}$/.test(phone)
    ) {
      toast({
        title: "Enter a valid name and mobile number",
        variant: "destructive",
      });

      return;
    }

    if (!screenshot) {
      toast({
        title: "Please upload payment screenshot",
        variant: "destructive",
      });

      return;
    }

    if (
      !Number.isSafeInteger(paidNum) ||
      paidNum <= 0 ||
      paidNum > totalAmount
    ) {
      toast({
        title: "Please enter a valid paid amount",
        variant: "destructive",
      });

      return;
    }

    setSubmitting(true);

    try {
      const dateText = format(
        new Date(),
        "dd/MM/yyyy"
      );

      setReceiptDate(dateText);

      const file = await generateReceiptImage(
        dateText
      );

      setReceiptFile(file);

      await downloadPDF(file);

      setIsReady(true);

      toast({
        title: "Provisional receipt generated",
        description:
          "Send your booking details and payment screenshot through WhatsApp.",
      });

    } catch {
      toast({
        title: "Receipt generation failed",
        description: "Please try again.",
        variant: "destructive",
      });

    } finally {
      setSubmitting(false);
    }
  };

  /* Receipt Ready Screen */

  if (isReady && receiptFile) {
    return (
      <div className="space-y-4">

        <div className="text-center space-y-2">

          <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto" />

          <h3 className="text-xl font-bold text-primary">
            Booking Request Ready
          </h3>

          <p className="text-sm text-muted-foreground">
            Your provisional receipt has been generated.
            Send your details and payment screenshot
            to our WhatsApp number.
          </p>

        </div>

        {/* Payment Summary Card */}

        <div className="border rounded-xl overflow-hidden">

          <div className="bg-primary text-primary-foreground p-4 text-center">

            <h3 className="font-bold">
              SATHYA ELITE PROPERTIES
            </h3>

            <p className="text-sm">
              PLOTZA - REDHILLS
            </p>

            <p className="text-xs mt-1">
              PROVISIONAL BOOKING RECEIPT
            </p>

          </div>

          <div className="p-4 space-y-3">

            <div className="text-center bg-emerald-50 rounded-lg p-4">

              <p className="text-xs text-gray-600">
                Customer Reported Payment
              </p>

              <p className="text-3xl font-bold text-emerald-600">
                {money(paidNum)}
              </p>

              <p className="text-xs font-semibold text-amber-600 mt-2">
                VERIFICATION PENDING
              </p>

            </div>

            <div className="flex justify-between text-sm">
              <span>Name</span>
              <strong>{name}</strong>
            </div>

            <div className="flex justify-between text-sm">
              <span>Mobile</span>
              <strong>{phone}</strong>
            </div>

            <div className="flex justify-between text-sm">
              <span>Plot Number</span>
              <strong>{plot.plotNo}</strong>
            </div>

            <div className="flex justify-between text-sm">
              <span>Plot Size</span>
              <strong>{plot.area} Sq.ft</strong>
            </div>

            <div className="flex justify-between text-sm">
              <span>Receipt Date</span>
              <strong>{receiptDate}</strong>
            </div>

          </div>
        </div>

        {/* Step 1: WhatsApp Details */}

        <Button
          type="button"
          onClick={openWhatsApp}
          className="w-full h-12 bg-[#25D366] hover:bg-[#1DA851] text-white"
        >
          1. Send Booking Details on WhatsApp
        </Button>

        {/* Step 2: Share Images */}

        <Button
          type="button"
          onClick={sharePaymentFiles}
          className="w-full h-12 bg-[#128C7E] hover:bg-[#075E54] text-white"
        >
          2. Share Receipt & Payment Screenshot
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          Select WhatsApp and send both images to
          +91 9962619121. If sharing is unavailable,
          attach both images manually.
        </p>

        {/* Download Image */}

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => downloadImage(receiptFile)}
        >
          Download Receipt Image (PNG)
        </Button>

        {/* Download PDF Again */}

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => {
            downloadPDF(receiptFile).catch(() => {
              toast({
                title: "PDF download failed",
                variant: "destructive",
              });
            });
          }}
        >
          Download Receipt PDF
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => setIsReady(false)}
        >
          Edit Booking Details
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          Payment and plot booking will be confirmed
          only after verification by our team.
        </p>

      </div>
    );
  }

  /* Booking Form */

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >

      <OfferBanner compact />

      {/* Payment Information */}

      <div className="bg-muted/50 rounded-xl p-4 text-center space-y-2">

        <p className="text-sm font-medium text-foreground">
          Online Booking — Minimum Advance
        </p>

        <p className="text-3xl font-bold text-accent">
          {money(ONLINE_ADVANCE)}
        </p>

        <p className="text-xs text-muted-foreground">
          {plot.plotNo} — {plot.area} sq.ft |
          Total: {money(totalAmount)}
        </p>

      </div>

      {/* Existing QR Code */}

      <div className="text-center space-y-2">

        <p className="text-sm font-semibold text-foreground">
          Scan QR to Pay via UPI
        </p>

        <img
          src={paymentQR}
          alt="UPI QR Code"
          className="w-48 h-48 mx-auto rounded-xl border-2 border-accent/30 object-contain bg-white p-2"
        />

        <p className="text-xs text-muted-foreground">
          After payment, upload screenshot below
        </p>

      </div>

      {/* Name */}

      <div>

        <label className="block text-sm font-medium mb-1.5">
          Your Name *
        </label>

        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          maxLength={100}
          required
        />

      </div>

      {/* Mobile Number */}

      <div>

        <label className="block text-sm font-medium mb-1.5">
          Phone Number *
        </label>

        <Input
          type="tel"
          value={phone}
          onChange={(e) =>
            setPhone(
              e.target.value
                .replace(/[^0-9]/g, "")
                .slice(0, 10)
            )
          }
          placeholder="10-digit number"
          maxLength={10}
          inputMode="numeric"
          required
        />

      </div>

      {/* Payment Screenshot */}

      <div>

        <label className="block text-sm font-medium mb-1.5">
          Payment Screenshot * (Required)
        </label>

        <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-4 cursor-pointer hover:border-accent/50 transition-colors bg-muted/30">

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {screenshotPreview ? (

            <div className="text-center space-y-2">

              <img
                src={screenshotPreview}
                alt="Payment screenshot"
                className="max-h-40 rounded-lg object-contain mx-auto"
              />

              <p className="text-xs text-emerald-600 font-medium">
                Screenshot selected
              </p>

              <p className="text-xs text-muted-foreground">
                Tap to change screenshot
              </p>

            </div>

          ) : (

            <>
              <Upload className="h-8 w-8 text-muted-foreground mb-2" />

              <span className="text-sm text-muted-foreground">
                Tap to upload screenshot
              </span>
            </>

          )}

        </label>

      </div>

      {/* Amount Paid */}

      <div>

        <label className="block text-sm font-medium mb-1.5">
          Amount Paid *
        </label>

        <Input
          type="text"
          value={paidAmount}
          onChange={(e) =>
            setPaidAmount(
              e.target.value.replace(/[^0-9]/g, "")
            )
          }
          placeholder="Enter paid amount"
          inputMode="numeric"
          maxLength={10}
          required
        />

      </div>

      {/* Payment Summary */}

      {paidNum > 0 && (

        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2">

          <h4 className="text-sm font-semibold text-emerald-700">
            Payment Summary
          </h4>

          <div className="flex justify-between text-sm text-gray-700">
            <span>Booking Type</span>
            <strong>Online</strong>
          </div>

          <div className="flex justify-between text-sm text-gray-700">
            <span>Minimum Advance</span>
            <strong>{money(ONLINE_ADVANCE)}</strong>
          </div>

          <div className="flex justify-between text-sm text-gray-700">
            <span>Reported Amount Paid</span>
            <strong className="text-emerald-600">
              {money(paidNum)}
            </strong>
          </div>

          <div className="flex justify-between text-sm border-t border-emerald-200 pt-2 text-gray-700">
            <span>Advance Balance</span>
            <strong className="text-red-500">
              {money(remainingAmount)}
            </strong>
          </div>

          <p className="text-xs text-amber-600 text-center">
            Payment verification pending
          </p>

        </div>

      )}

      {/* Submit Button */}

      <Button
        type="submit"
        variant="hero"
        className="w-full"
        disabled={submitting}
      >

        {submitting ? (

          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating Receipt...
          </>

        ) : (

          <>
            <FileText className="mr-2 h-4 w-4" />
            Submit & Download Receipt
          </>

        )}

      </Button>

      <p className="text-[10px] text-muted-foreground text-center">
        A provisional receipt will be generated.
        Share your payment screenshot and booking details
        through WhatsApp for verification.
      </p>

    </form>
  );
};

export default ProjectsPage;
