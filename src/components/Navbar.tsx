import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Envelope, List, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Industries", href: "#industries" },
  { name: "Testimonials", href: "#testimonials" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-primary/95 backdrop-blur-md py-4 shadow-lg"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="/" className="flex flex-col">
          <span className="text-2xl font-display font-bold text-white tracking-tight leading-none">
            LANDON
          </span>
          <span className="text-[0.65rem] tracking-[0.3em] text-accent font-medium uppercase mt-0.5 ml-0.5">
            Accounting
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-accent transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6 border-l border-white/10 pl-10">
            <a
              href="tel:425-214-2460"
              className="flex items-center gap-2 text-white/90 hover:text-accent transition-colors"
            >
              <Phone weight="fill" className="text-accent" size={18} />
              <span className="text-sm font-medium">425-214-2460</span>
            </a>
            <Button
              className="bg-accent hover:bg-accent/90 text-primary font-semibold px-6"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Free Consultation
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <List size={28} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-primary flex flex-col p-8"
          >
            <div className="flex justify-end mb-12">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-accent transition-colors"
              >
                <X size={32} />
              </button>
            </div>

            <div className="flex flex-col gap-8 mb-12">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-display text-white hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-6">
              <a
                href="tel:425-214-2460"
                className="flex items-center gap-4 text-white hover:text-accent transition-colors"
              >
                <Phone weight="fill" className="text-accent" size={24} />
                <span className="text-xl font-medium">425-214-2460</span>
              </a>
              <a
                href="mailto:duane@landonaccounting.com"
                className="flex items-center gap-4 text-white hover:text-accent transition-colors"
              >
                <Envelope weight="fill" className="text-accent" size={24} />
                <span className="text-xl font-medium">duane@landonaccounting.com</span>
              </a>
              <Button
                className="w-full bg-accent hover:bg-accent/90 text-primary font-bold py-6 text-lg mt-4"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Free Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
