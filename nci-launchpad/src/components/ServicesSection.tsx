import {
  Globe,
  Palette,
  Code,
  Layers,
  Settings,
  Rocket,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Custom Website Development",
    description:
      "Modern, fast, and secure websites tailored to your business needs with the latest technologies.",
  },
  {
    icon: Palette,
    title: "Web Design (UI/UX)",
    description:
      "Beautiful, responsive designs with clean layouts that provide exceptional user experiences.",
  },
  {
    icon: Code,
    title: "Frontend & Backend Development",
    description:
      "Full-stack development with robust architectures that scale with your business growth.",
  },
  {
    icon: Layers,
    title: "Web Application Development",
    description:
      "Complex web applications with rich functionality, real-time features, and seamless performance.",
  },
  {
    icon: Settings,
    title: "Maintenance & Optimization",
    description:
      "Ongoing support, performance improvements, and updates to keep your digital products running smoothly.",
  },
  {
    icon: Rocket,
    title: "Future-Ready Solutions",
    description:
      "Cutting-edge technologies and best practices that prepare your business for tomorrow's challenges.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We offer comprehensive digital solutions to help your business thrive 
            in the modern digital landscape.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
