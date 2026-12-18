import { motion } from "framer-motion";
import { CheckCircle, ShieldCheck, Timer, UserCheck } from "@phosphor-icons/react";
import { useEffect, useState, useRef } from "react";

const STATS = [
  { label: "Years Experience", value: 20, suffix: "+", icon: Timer },
  { label: "Certified CPA", value: 1, suffix: "", icon: ShieldCheck, isCredential: true },
  { label: "Enrolled Agent", value: 1, suffix: "", icon: UserCheck, isCredential: true },
  { label: "Small Business Expert", value: 1, icon: CheckCircle, isCredential: true },
];

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function TrustStats() {
  return (
    <section className="bg-primary py-20 border-y border-white/5 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,#C9A96E_0%,transparent_50%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
                <stat.icon 
                  weight="duotone" 
                  className="text-accent group-hover:text-primary transition-colors duration-300" 
                  size={32} 
                />
              </div>
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                {stat.isCredential ? (
                  <CheckCircle weight="fill" className="text-accent inline-block" />
                ) : (
                  <CountUp value={stat.value} suffix={stat.suffix} />
                )}
              </div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/50 group-hover:text-accent transition-colors duration-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 max-w-3xl mx-auto text-center"
        >
          <blockquote className="text-2xl md:text-3xl font-display italic text-white/90 leading-relaxed">
            "Accounting is more than numbers. It's about giving business owners and organizations the clarity and confidence to make better decisions."
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
