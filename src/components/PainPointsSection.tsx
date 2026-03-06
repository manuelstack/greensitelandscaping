import { EyeOff, TrendingDown, Shuffle } from "lucide-react";

const painPoints = [
  {
    icon: EyeOff,
    title: "No website = invisible on Google",
    description: "If customers can't find you online, they'll hire someone they can. 97% of people search online for local services.",
  },
  {
    icon: TrendingDown,
    title: "Old site = losing clients to competitors",
    description: "An outdated website makes your business look outdated. First impressions happen in 0.05 seconds.",
  },
  {
    icon: Shuffle,
    title: "Word of mouth only = unpredictable income",
    description: "Referrals are great, but they're unreliable. A website brings in leads 24/7, rain or shine.",
  },
];

const PainPointsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Sound Familiar?
          </h2>
          <p className="text-lg text-muted-foreground">
            These are the 3 biggest reasons landscaping companies miss out on jobs every single week.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {painPoints.map((point, i) => (
            <div
              key={i}
              className="bg-card rounded-xl p-8 shadow-card hover:shadow-elevated transition-shadow duration-300 border border-border"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <point.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPointsSection;
