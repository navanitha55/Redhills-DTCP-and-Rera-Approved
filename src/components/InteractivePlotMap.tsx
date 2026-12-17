
import { useState } from "react";
import { X, Send, Square, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { plots, pp1, pp2, type PlotData } from "@/data/plotsData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { PLOT_COLORS } from "@/config/plotConfig";

const WHATSAPP_NUMBER = "919962619121";

type FilterType =
  | "all"
  | "available"
  | "booked"
  | "registered"
  | "reserved"
  | "villa";

const allPlots: PlotData[] = [...plots, pp1, pp2];

const InteractivePlotMap = () => {
  const { toast } = useToast();

  const [filter, setFilter] =
    useState<FilterType>("all");

  const [selectedPlot, setSelectedPlot] =
    useState<PlotData | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    location: "",
  });

  const filtered =
    filter === "all"
      ? allPlots
      : filter === "villa"
      ? allPlots.filter((p) => p.villa)
      : allPlots.filter((p) => p.status === filter);

  const counts = {
    all: allPlots.length,
    available: allPlots.filter(
      (p) => p.status === "available"
    ).length,
    booked: allPlots.filter(
      (p) => p.status === "booked"
    ).length,
    registered: allPlots.filter(
      (p) => p.status === "registered"
    ).length,
    reserved: allPlots.filter(
      (p) => p.status === "reserved"
    ).length,
    villa: allPlots.filter(
      (p) => p.villa
    ).length,
  };

  const plotStyles = (plot: PlotData) => {
    if (plot.villa) return PLOT_COLORS.villa.grid;

    switch (plot.status) {
      case "available":
        return PLOT_COLORS.available.grid;

      case "booked":
        return PLOT_COLORS.booked.grid;

      case "registered":
        return PLOT_COLORS.registered.grid;

      case "reserved":
        return "bg-orange-400 text-white border-orange-500 cursor-default";

      default:
        return "bg-gray-400 text-white border-gray-500";
    }
  };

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
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedPlot) return;

    if (!formData.name.trim()) {
      toast({
        title: "Please enter your name",
        variant: "destructive",
      });
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.number)) {
      toast({
        title: "Please enter a valid 10-digit mobile number",
        variant: "destructive",
      });
      return;
    }

    const message = `🏡 *PLOTZA REDHILLS - NEW ENQUIRY*

*Name:* ${formData.name.trim()}
*Mobile:* ${formData.number.trim()}
*Location:* ${formData.location.trim() || "Not provided"}

*Plot No:* ${selectedPlot.plotNo}
*Area:* ${selectedPlot.area} Sq.ft

*Source:* Website`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    toast({
      title: "Continue on WhatsApp",
      description:
        "Please click Send in WhatsApp to complete your enquiry.",
    });
  };

  const filters: {
    key: FilterType;
    label: string;
    color: string;
  }[] = [
    {
      key: "all",
      label: "All",
      color: "bg-primary text-primary-foreground",
    },
    {
      key: "available",
      label: "Available",
      color: PLOT_COLORS.available.filter,
    },
    {
      key: "booked",
      label: "Booked",
      color: PLOT_COLORS.booked.filter,
    },
    {
      key: "registered",
      label: "Registered",
      color: PLOT_COLORS.registered.filter,
    },
    {
      key: "villa",
      label: "Villa",
      color: PLOT_COLORS.villa.filter,
    },
  ];

  return (
    <section
      id="plot-map"
      className="section-padding bg-gradient-to-b from-muted/30 to-background"
    >
      <div className="container mx-auto">

        {/* Section Heading */}

        <div className="text-center mb-8">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            📋 Plot Selection
          </span>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            Sumangali Plotza – Choose Your Plot
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Click on any plot to enquire or{" "}
            <Link
              to="/projects"
              className="text-accent hover:underline font-semibold"
            >
              view detailed list
            </Link>
          </p>
        </div>

        {/* Plot Legend */}

        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {[
            {
              label: "Available",
              color: PLOT_COLORS.available.legend,
            },
            {
              label: "Booked",
              color: PLOT_COLORS.booked.legend,
            },
            {
              label: "Registered",
              color: PLOT_COLORS.registered.legend,
            },
            {
              label: "Villa",
              color: PLOT_COLORS.villa.legend,
            },
          ].map((l) => (
            <div
              key={l.label}
              className="flex items-center gap-2"
            >
              <div
                className={`w-4 h-4 rounded ${l.color}`}
              />

              <span className="text-sm font-medium text-foreground">
                {l.label}
              </span>
            </div>
          ))}
        </div>

        {/* Filter Buttons */}

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border-2 ${
                filter === f.key
                  ? `${f.color} border-transparent shadow-md scale-105`
                  : "bg-card text-foreground border-border hover:border-accent/40"
              }`}
            >
              {f.label} ({counts[f.key]})
            </button>
          ))}
        </div>

        {/* Plot Grid */}

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2 sm:gap-3">
            {filtered.map((plot) => (
              <button
                key={plot.id}
                onClick={() => setSelectedPlot(plot)}
                className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center font-bold text-sm sm:text-base transition-all duration-200 shadow-sm hover:shadow-lg hover:scale-105 ${plotStyles(plot)}`}
                title={`${plot.plotNo} – ${plot.area} sqft – ${plot.facing}`}
              >
                <span>{plot.id}</span>

                <span className="text-[9px] sm:text-[10px] font-normal opacity-80">
                  {plot.area}sq
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Plot Enquiry Popup */}

        {selectedPlot && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedPlot(null)}
          >
            <div
              className="bg-card rounded-2xl shadow-2xl border border-border w-full max-w-md animate-fade-in overflow-hidden max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >

              {/* Popup Header */}

              <div
                className={`p-5 text-white ${
                  selectedPlot.villa
                    ? PLOT_COLORS.villa.modal
                    : selectedPlot.status === "available"
                    ? PLOT_COLORS.available.modal
                    : selectedPlot.status === "booked"
                    ? PLOT_COLORS.booked.modal
                    : selectedPlot.status === "registered"
                    ? PLOT_COLORS.registered.modal
                    : "bg-gray-500"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">
                      {selectedPlot.plotNo}
                    </h3>

                    <span className="capitalize text-sm opacity-90">
                      {selectedPlot.status}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPlot(null)}
                    className="p-1.5 hover:bg-white/20 rounded-full transition-colors"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-4">

                {/* Plot Information */}

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted/50 rounded-xl p-3 text-center">
                    <Square className="h-5 w-5 mx-auto text-accent mb-1" />

                    <p className="text-xs text-muted-foreground">
                      Area
                    </p>

                    <p className="font-bold text-lg text-foreground">
                      {selectedPlot.area} sqft
                    </p>
                  </div>

                  <div className="bg-muted/50 rounded-xl p-3 text-center">
                    <MapPin className="h-5 w-5 mx-auto text-accent mb-1" />

                    <p className="text-xs text-muted-foreground">
                      Facing
                    </p>

                    <p className="font-bold text-lg text-foreground">
                      {selectedPlot.facing}
                    </p>
                  </div>
                </div>

                {/* Simple WhatsApp Enquiry Form */}

                <form
                  onSubmit={handleSubmit}
                  className="space-y-3 pt-2 border-t border-border"
                >
                  <h4 className="font-semibold text-foreground">
                    Enquire About This Plot
                  </h4>

                  <Input
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    required
                    maxLength={100}
                  />

                  <Input
                    type="tel"
                    placeholder="Mobile Number *"
                    value={formData.number}
                    onChange={handleNumberInput}
                    required
                    maxLength={10}
                    inputMode="numeric"
                  />

                  <Input
                    placeholder="Your Location (Optional)"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        location: e.target.value,
                      })
                    }
                    maxLength={100}
                  />

                  <Button
                    type="submit"
                    variant="hero"
                    className="w-full"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Enquire on WhatsApp
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Your details will open in WhatsApp.
                    Please click Send to complete your enquiry.
                  </p>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default InteractivePlotMap;
