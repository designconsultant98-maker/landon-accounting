import { motion } from "framer-motion";
import { Quotes } from "@phosphor-icons/react";

const INDUSTRIES = [
  {
    title: "Small Businesses",
    img: "/assets/industry-small-business.jpg",
    desc: "Personalized bookkeeping, payroll, and tax planning to help your business thrive.",
  },
  {
    title: "Nonprofit Organizations",
    img: "/assets/industry-nonprofit.jpg",
    desc: "Specialized financial oversight and reporting for mission-driven organizations.",
  },
  {
    title: "Individuals",
    img: "/assets/industry-individual.jpg",
    desc: "Strategic tax preparation and wealth preservation for individuals and families.",
  },
];

export function IndustryAndTestimonials() {
  return (
    <section id="industries" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#846938] font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Sectors We Serve
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-primary mb-6"
          >
            Specialized Expertise for Every Client
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative h-[450px] group overflow-hidden rounded-2xl cursor-pointer"
            >
              <img
                src={industry.img}
                alt={industry.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-display font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {industry.title}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed mb-4 transition-all duration-500 opacity-0 group-hover:opacity-100 sm:opacity-50 sm:group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
                  {industry.desc}
                </p>
                <div className="w-12 h-1 bg-accent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial Section */}
        <div id="testimonials" className="relative">
          <div className="absolute -top-12 -left-4 text-accent/10">
            <Quotes size={160} weight="fill" />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto bg-primary/5 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl" />
            
            <Quotes className="text-accent mx-auto mb-10" size={64} weight="duotone" />
            
            <p className="text-2xl md:text-3xl lg:text-4xl font-display font-bold italic text-primary leading-snug mb-12">
              "Duane is a very professional, prompt, and thorough accountant. We've worked with him for several years and his advice is always on point. He has been instrumental in keeping our financial records organized and ready for audits."
            </p>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-1 bg-accent mb-6" />
              <div className="font-display font-bold text-xl text-primary">Satisfied Business Owner</div>
              <div className="text-accent font-bold text-xs tracking-widest uppercase mt-1">Client since 2018</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
