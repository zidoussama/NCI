import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer:
      "Project timelines vary based on scope and complexity. A simple website typically takes 2-4 weeks, while complex web applications may take 2-3 months. We'll provide a detailed timeline during our initial consultation.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We use modern, industry-standard technologies including React, TypeScript, Node.js, and various databases. We choose the best tech stack based on your project's specific needs to ensure performance, scalability, and maintainability.",
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer:
      "Yes! We offer comprehensive maintenance packages that include security updates, performance optimization, bug fixes, and feature enhancements. We're committed to the long-term success of your digital product.",
  },
  {
    question: "How do you handle project communication?",
    answer:
      "We believe in transparent, regular communication. You'll have a dedicated point of contact, and we provide weekly progress updates. We use collaborative tools to keep you informed at every stage of development.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "We offer flexible pricing based on project requirements. This can be fixed-price for well-defined projects or time-and-materials for ongoing work. Contact us for a free consultation and custom quote tailored to your needs.",
  },

];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Got questions? We've got answers. Here are some common questions 
            about our services and process.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/50"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
