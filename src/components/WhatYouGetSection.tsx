import { Smartphone, Search, Mail, Zap, CalendarCheck, Palette } from "lucide-react";

const features = [
  { icon: Smartphone, title: "Mobile-Friendly Design", desc: "Looks perfect on phones, tablets, and desktops" },
  { icon: Search, title: "Google-Ready (SEO)", desc: "Built to rank for local landscaping searches" },
  { icon: Mail, title: "Lead Capture Form", desc: "Turn visitors into leads with smart contact forms" },
  { icon: Zap, title: "Fast Loading", desc: "Lightning-fast pages that keep visitors engaged" },
  { icon: CalendarCheck, title: "Booking Button", desc: "Make it easy for clients to request a quote" },
  { icon: Palette, title: "Professional Branding", desc: "Custom design that reflects your business quality" },
];

const WhatYouGetSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Everything Your Website Needs
          </h2>
          <p className="text-lg text-muted-foreground">
            We handle every detail so you can focus on what you do best — making properties look amazing.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-4 p-6 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGetSection;
