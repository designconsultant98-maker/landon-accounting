import { motion } from "framer-motion";
import { BlurText } from "@/components/library/BlurText";
import { Button } from "@/components/ui/button";
import { CaretRight } from "@phosphor-icons/react";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Cinematic Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Dark Navy Scrim */}
        <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]" />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40" />
      </div>

      <div className="container relative z-10 mx-auto px-6 pt-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent mb-8"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase">
            Tax Season 2024
          </span>
        </motion.div>

        <h1 className="max-w-5xl">
          <BlurText
            text="Tax Season Doesn't Have to Be Stressful."
            className="text-white text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-6 justify-center"
            delay={80}
            animateBy="words"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl text-lg md:text-xl text-white/80 font-sans mb-12 leading-relaxed"
        >
          Get the clarity, confidence, and professional accounting support you need to make smarter financial decisions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary font-bold px-8 h-14 text-lg group"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Schedule Your Tax Consultation
            <CaretRight weight="bold" className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white/20 text-white hover:bg-white/10 hover:text-white px-8 h-14 text-lg backdrop-blur-sm"
            onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explore Our Services
          </Button>
        </motion.div>

        {/* Decorative Floating Cards (Glassmorphism) */}
        <div className="absolute top-1/2 left-1/4 -translate-x-full hidden xl:block pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl w-64 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <div className="w-5 h-5 bg-accent rounded-sm" />
              </div>
              <div className="space-y-1">
                <div className="w-20 h-2 bg-white/20 rounded" />
                <div className="w-12 h-1.5 bg-white/10 rounded" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="w-full h-2 bg-accent/40 rounded" />
              <div className="w-[80%] h-2 bg-white/10 rounded" />
              <div className="w-full h-2 bg-white/10 rounded" />
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-1/4 right-1/4 translate-x-full hidden xl:block pointer-events-none">
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl w-56 shadow-2xl"
          >
            <div className="text-accent text-3xl font-bold mb-1">98%</div>
            <div className="text-white/60 text-xs font-bold uppercase tracking-wider mb-4">Accuracy Rate</div>
            <div className="flex gap-1 h-12 items-end">
              <div className="flex-1 bg-accent/20 h-[40%] rounded-t-sm" />
              <div className="flex-1 bg-accent/40 h-[60%] rounded-t-sm" />
              <div className="flex-1 bg-accent/60 h-[90%] rounded-t-sm" />
              <div className="flex-1 bg-accent h-[75%] rounded-t-sm" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
