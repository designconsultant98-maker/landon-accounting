import { motion } from "framer-motion";
import { GraduationCap, Briefcase, IdentificationCard } from "@phosphor-icons/react";

const TIMELINE = [
  { year: "2000", title: "Professional Start", desc: "Began journey in public accounting and financial consulting." },
  { year: "2005", title: "CPA Certification", desc: "Earned Certified Public Accountant designation." },
  { year: "2010", title: "Landon Accounting", desc: "Founded firm to provide personalized CPA services." },
  { year: "2015", title: "EA Designation", desc: "Achieved Enrolled Agent status for federal tax representation." },
];

export function AboutDuane() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Portrait Side */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="/assets/duane-portrait.jpg"
                alt="Duane Landon, CPA, EA"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <div className="text-2xl font-display font-bold">Duane Landon</div>
                <div className="text-accent font-bold text-sm tracking-widest uppercase drop-shadow-md">CPA, EA</div>
              </div>
            </motion.div>

            {/* Decorative Gold Elements */}
            <div className="absolute -top-12 -left-12 w-48 h-48 border border-accent/20 rounded-full z-0 animate-spin-slow" />
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent/5 rounded-full z-0" />
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-[#846938] font-bold uppercase tracking-[0.3em] text-sm mb-6 block">
                The Expert Behind Landon Accounting
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary mb-8 leading-tight">
                Experience You Can Trust. Guidance You Can Count On.
              </h2>
              <p className="text-lg text-primary/70 font-sans mb-10 leading-relaxed">
                As an experienced CPA and Enrolled Agent with more than 20 years of experience, Duane Landon has dedicated his career to providing clarity in the complex world of finance. Specialized in nonprofit accounting and small business tax strategies, he brings a personalized approach to every client.
              </p>

              {/* Stats/Icons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="text-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-primary">High Education</h4>
                    <p className="text-sm text-primary/60">Advanced accounting degrees & continuous training.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <IdentificationCard className="text-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-primary">Dual Licensed</h4>
                    <p className="text-sm text-primary/60">CPA and Enrolled Agent (EA) certifications.</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-6">
                <h4 className="text-sm font-bold uppercase tracking-widest text-primary/60 mb-6 font-bold">Professional Timeline</h4>
                {TIMELINE.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-6 relative"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                      {i !== TIMELINE.length - 1 && <div className="w-px h-full bg-accent/20" />}
                    </div>
                    <div className="pb-6">
                      <div className="text-[#846938] font-bold text-sm">{item.year}</div>
                      <div className="font-display font-bold text-primary">{item.title}</div>
                      <div className="text-sm text-primary/60">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
