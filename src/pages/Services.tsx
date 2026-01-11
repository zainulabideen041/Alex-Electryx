import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  Zap,
  Building2,
  Fan,
  Sun,
  Wrench,
  Cable,
  ArrowRight,
  CheckCircle,
  Shield,
  Users,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Zap,
    title: "Commercial Electrical",
    description:
      "Complete electrical systems for offices, retail spaces, and commercial buildings.",
    features: [
      "Power distribution systems",
      "Lighting design & installation",
      "Emergency backup systems",
      "Electrical panel upgrades",
      "Code compliance inspections",
    ],
  },
  {
    icon: Building2,
    title: "Industrial Systems",
    description:
      "Heavy-duty electrical infrastructure for manufacturing and industrial facilities.",
    features: [
      "High-voltage installations",
      "Motor control centers",
      "Process automation wiring",
      "Arc flash studies",
      "Industrial lighting systems",
    ],
  },
  {
    icon: Fan,
    title: "HVAC & MEP Services",
    description:
      "Integrated mechanical, electrical, and plumbing solutions for complete building systems.",
    features: [
      "HVAC electrical connections",
      "Building automation systems",
      "Plumbing system integration",
      "Fire alarm systems",
      "MEP coordination",
    ],
  },
  {
    icon: Sun,
    title: "Energy Solutions",
    description:
      "Sustainable energy systems for reduced costs and environmental impact.",
    features: [
      "Solar panel installation",
      "Battery storage systems",
      "EV charging stations",
      "Energy audits",
      "Smart grid integration",
    ],
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "24/7 emergency service and preventive maintenance programs.",
    features: [
      "24/7 emergency response",
      "Preventive maintenance",
      "Equipment testing",
      "Thermographic inspections",
      "Scheduled maintenance plans",
    ],
  },
  {
    icon: Cable,
    title: "Data & Communications",
    description:
      "Structured cabling and low-voltage systems for modern connectivity.",
    features: [
      "Structured cabling",
      "Fiber optic installations",
      "Network infrastructure",
      "Access control systems",
      "Security system wiring",
    ],
  },
];

const Services = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        servicesRef.current?.children || [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 80%",
          },
        }
      );
    }, servicesRef);

    return () => ctx.revert();
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section
        ref={heroRef}
        className="pt-32 pb-20 gradient-hero relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4 lg:px-8 relative z-10"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-6">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-primary-foreground/90">
                Full-Service Electrical & MEP
              </span>
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              From commercial buildings to industrial facilities, we provide
              comprehensive electrical and MEP services tailored to your
              project's unique requirements.
            </p>
          </div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div ref={servicesRef} className="space-y-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="group grid lg:grid-cols-5 gap-8 p-8 rounded-2xl bg-card border border-border shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300">
                      <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-2">
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-3">
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature, j) => (
                      <div key={j} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Our Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How We Work
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process ensures your project is completed on time,
              within budget, and exceeds expectations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Consultation",
                desc: "We discuss your needs, timeline, and budget to understand your project requirements.",
              },
              {
                step: "02",
                title: "Planning",
                desc: "Our engineers create detailed plans and specifications for your approval.",
              },
              {
                step: "03",
                title: "Execution",
                desc: "Our certified team executes the project with precision and safety protocols.",
              },
              {
                step: "04",
                title: "Delivery",
                desc: "Final inspection, testing, and handover with complete documentation.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 rounded-2xl bg-card border border-border"
              >
                <div className="text-5xl font-bold text-primary/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and detailed quote for
              your project.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact">
                Request a Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
