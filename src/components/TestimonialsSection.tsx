import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mike Rodriguez",
    company: "Rodriguez Landscaping",
    location: "Austin, TX",
    text: "Before GreenSite Pro, I was getting maybe 2 calls a week. Now I'm booking 10-15 jobs a month just from my website. Best investment I've made for my business.",
  },
  {
    name: "Sarah Thompson",
    company: "Thompson Lawn & Garden",
    location: "Denver, CO",
    text: "I was embarrassed to send people to my old website. Now clients tell me it looks as good as the big companies. My quote requests have tripled since launch.",
  },
  {
    name: "James Park",
    company: "Park's Premier Landscaping",
    location: "Atlanta, GA",
    text: "The team understood exactly what landscaping clients look for. My site shows up on the first page of Google for 'landscaping near me' in my area. Game changer.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Landscapers Love Working With Us
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it — hear from business owners like you.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-card rounded-xl p-8 shadow-card border border-border">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6">"{t.text}"</p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.company} · {t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
