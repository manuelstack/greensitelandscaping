import beforeSite from "@/assets/before-site.jpg";
import afterSite from "@/assets/after-site.jpg";

const BeforeAfterSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            The Difference a Great Website Makes
          </h2>
          <p className="text-lg text-muted-foreground">
            Which website would you trust to care for your property?
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden border-2 border-destructive/30 shadow-card">
              <img src={beforeSite} alt="Outdated landscaping website" className="w-full h-auto" />
              <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-sm font-semibold px-3 py-1 rounded-full">
                ✗ Before
              </div>
            </div>
            <p className="text-center text-muted-foreground text-sm">Outdated, cluttered, no mobile support</p>
          </div>
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden border-2 border-primary/30 shadow-card">
              <img src={afterSite} alt="Modern landscaping website" className="w-full h-auto" />
              <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full">
                ✓ After
              </div>
            </div>
            <p className="text-center text-muted-foreground text-sm">Clean, modern, built to convert visitors into clients</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
