import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-20 py-5">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Leaf className="w-7 h-7 text-primary-foreground" />
          <span className="text-xl font-bold font-heading text-primary-foreground">
            GreenSite Pro
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-primary-foreground/80 text-sm font-medium">
          <a href="#services" className="hover:text-primary-foreground transition-colors">Services</a>
          <a href="#pricing" className="hover:text-primary-foreground transition-colors">Pricing</a>
          <a href="#testimonials" className="hover:text-primary-foreground transition-colors">Testimonials</a>
          <Button size="sm" className="font-semibold">Get Started</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
