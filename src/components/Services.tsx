import { motion } from "framer-motion";
import { TiltCard } from "@/components/library/TiltCard";
import { Notebook, Receipt, UserGear, ChartBarHorizontal, ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

const SERVICES = [
  {
    title: "Bookkeeping",
    desc: "Accurate financial records, timely reporting, and meaningful financial insights for your growth.",
    icon: Notebook,
  },
  {
    title: "Tax Preparation",
    desc: "Professional tax preparation for individuals, small businesses, and nonprofit organizations.",
    icon: Receipt,
  },
  {
    title: "Part-Time Controller",
    desc: "Financial oversight, bookkeeping quality control, reporting, and strategic accounting guidance.",
    icon: UserGear,
  },
  {
    title: "Audit Preparation",
    desc: "Get your financial records and accounting processes organized and ready for professional audits.",
    icon: ChartBarHorizontal,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-off-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#846938] font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Precision Accounting
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary mb-6"
          >
            Our Core Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-primary/60"
          >
            Tailored financial solutions designed to provide clarity and stability for your business or organization.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <TiltCard
                rotationFactor={10}
                className="h-full bg-white border border-primary/5 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-500 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-accent transition-colors duration-500">
                  <service.icon 
                    weight="duotone" 
                    className="text-accent group-hover:text-primary transition-colors duration-500" 
                    size={40} 
                  />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="text-primary/60 mb-8 leading-relaxed">
                  {service.desc}
                </p>
                <button className="flex items-center gap-2 text-[#846938] font-bold uppercase text-xs tracking-widest group/btn hover:text-primary transition-colors">
                  Learn More 
                  <ArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 p-1 bg-gradient-to-r from-accent/20 via-accent to-accent/20 rounded-2xl max-w-4xl mx-auto"
        >
          <div className="bg-primary rounded-[calc(1rem-2px)] p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">Need a custom financial strategy?</h3>
            <p className="text-white/60 mb-8 max-w-2xl mx-auto">
              Every organization is unique. We provide specialized consulting and controller services tailored to your specific goals.
            </p>
            <Button
              className="bg-accent hover:bg-accent/90 text-primary font-bold px-10 h-14 text-lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get a Free Quote
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
