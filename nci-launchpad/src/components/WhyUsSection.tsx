import { Sparkles, Code2, Zap, Heart } from "lucide-react";

const reasons = [
  {
    icon: Sparkles,
    title: "Innovation First",
    description:
      "We stay ahead of the curve, using the latest technologies and methodologies to deliver cutting-edge solutions.",
  },
  {
    icon: Code2,
    title: "Clean & Scalable Code",
    description:
      "Our code is written with maintainability in mind, ensuring your product can grow and evolve with your business.",
  },
  {
    icon: Zap,
    title: "Performance & Reliability",
    description:
      "We build fast, optimized applications that deliver exceptional performance and reliability at scale.",
  },
  {
    icon: Heart,
    title: "User-Centered Design",
    description:
      "Every decision we make puts your users first, creating intuitive experiences that delight and convert.",
  },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why Choose <span className="text-primary">NCI</span>?
          </h2>
          <p className="text-lg text-muted-foreground">
            We combine technical excellence with a genuine passion for helping 
            businesses succeed in the digital world.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex gap-5 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
                <p className="text-muted-foreground text-sm">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
