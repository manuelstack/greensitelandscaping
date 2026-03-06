import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const CtaFooter = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", business: "", city: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Thanks!", description: "We'll be in touch within 24 hours." });
    setForm({ name: "", phone: "", business: "", city: "" });
  };

  return (
    <section className="py-20 lg:py-28 bg-foreground">
      <div className="container">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-background mb-4">
              Ready to get more clients?
            </h2>
            <p className="text-background/70 text-lg mb-6">
              Let's build your site. Fill out the form and we'll send you a free mockup within 48 hours.
            </p>
            <div className="flex items-center gap-3 text-background/50 text-sm">
              <span>✓ No obligation</span>
              <span>✓ Free preview</span>
              <span>✓ Quick turnaround</span>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
            />
            <Input
              placeholder="Phone Number"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
              className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
            />
            <Input
              placeholder="Business Name"
              value={form.business}
              onChange={(e) => setForm({ ...form, business: e.target.value })}
              required
              className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
            />
            <Input
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              required
              className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
            />
            <Button type="submit" size="lg" className="w-full text-base font-semibold py-6">
              Get My Free Preview
            </Button>
          </form>
        </div>
        <div className="mt-16 pt-8 border-t border-background/10 text-center text-background/40 text-sm">
          © 2026 GreenSite Pro. All rights reserved.
        </div>
      </div>
    </section>
  );
};

export default CtaFooter;
