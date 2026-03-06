import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Basic",
    price: "$499",
    desc: "Perfect for new landscaping businesses",
    features: ["1-page website", "Mobile responsive", "Contact form", "Basic SEO setup", "Google Maps integration"],
    popular: false,
  },
  {
    name: "Pro",
    price: "$999",
    desc: "Most popular for growing companies",
    features: ["5-page website", "Mobile responsive", "Lead capture forms", "Advanced SEO", "Google Maps", "Photo gallery", "Testimonials page"],
    popular: true,
  },
  {
    name: "Premium",
    price: "$1,499",
    desc: "For established landscaping businesses",
    features: ["10+ page website", "Mobile responsive", "Advanced lead forms", "Full SEO strategy", "Online booking system", "Blog setup", "Social media integration", "Priority support"],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            One-time investment. No hidden fees. Your website, built right.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 border transition-shadow ${
                tier.popular
                  ? "border-primary bg-card shadow-elevated scale-105"
                  : "border-border bg-card shadow-card"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
              <div className="mt-4 mb-2">
                <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                <span className="text-muted-foreground ml-1">one-time</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{tier.desc}</p>
              <Button className="w-full mb-6" variant={tier.popular ? "default" : "outline"}>
                Get Started
              </Button>
              <ul className="space-y-3">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
