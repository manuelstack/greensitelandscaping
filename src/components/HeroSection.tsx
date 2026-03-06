import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center">
      <img
        src={heroBg}
        alt="Beautiful landscaped garden"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="container relative z-10 py-20">
        <div className="max-w-2xl space-y-6">
          <div className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary-foreground/90">
            🌿 Web Design for Landscapers
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-primary-foreground">
            We Build Websites That Bring You More Landscaping Clients
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/80 max-w-xl leading-relaxed">
            Custom websites designed specifically for landscaping companies — built to rank on Google and turn visitors into booked jobs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="text-base px-8 py-6 font-semibold">
              See Our Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 py-6 font-semibold border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              Get a Free Preview
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
