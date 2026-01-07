import { Target, Lightbulb, Users } from "lucide-react";

const highlights = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To empower businesses with cutting-edge digital solutions that solve real problems and create lasting value.",
  },
  {
    icon: Lightbulb,
    title: "Our Vision",
    description:
      "To be the trusted development partner for forward-thinking companies building the future of digital experiences.",
  },
  {
    icon: Users,
    title: "Our Approach",
    description:
      "We collaborate closely with our clients, treating every project as a partnership focused on success.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="text-primary">NCI</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Next Code Innovations is a digital development startup specializing in web 
            development, web design, and innovative software solutions. We help startups, 
            businesses, and entrepreneurs turn their ideas into powerful, scalable, and 
            user-friendly digital products.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
