import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Envelope, MapPin, CalendarCheck } from "@phosphor-icons/react";
import { toast } from "sonner";

export function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! Your consultation request has been sent.");
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-off-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="w-full lg:w-1/2">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
            >
              Start the Conversation
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary mb-8 leading-tight"
            >
              Let's Make Your Finances Work Smarter.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-primary/60 mb-12 leading-relaxed"
            >
              Whether you need ongoing accounting support, tax preparation, or financial guidance, let's discuss how Landon Accounting can help.
            </motion.p>

            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-primary/5 group-hover:bg-accent transition-colors">
                  <Phone size={24} className="text-accent group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-primary/40 mb-1">Call Us Directly</div>
                  <a href="tel:425-214-2460" className="text-2xl font-display font-bold text-primary hover:text-accent transition-colors">
                    425-214-2460
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-primary/5 group-hover:bg-accent transition-colors">
                  <Envelope size={24} className="text-accent group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-primary/40 mb-1">Email Our Office</div>
                  <a href="mailto:duane@landonaccounting.com" className="text-2xl font-display font-bold text-primary hover:text-accent transition-colors">
                    duane@landonaccounting.com
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-primary/5 group-hover:bg-accent transition-colors">
                  <CalendarCheck size={24} className="text-accent group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-primary/40 mb-1">Consultation Hours</div>
                  <div className="text-lg font-sans font-medium text-primary">Mon - Fri: 9:00 AM - 5:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-primary/5"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-primary/60">Full Name</Label>
                    <Input id="name" required placeholder="John Doe" className="bg-primary/5 border-transparent focus:bg-white focus:border-accent" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-primary/60">Email Address</Label>
                    <Input id="email" type="email" required placeholder="john@company.com" className="bg-primary/5 border-transparent focus:bg-white focus:border-accent" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-primary/60">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(555) 000-0000" className="bg-primary/5 border-transparent focus:bg-white focus:border-accent" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="business" className="text-xs font-bold uppercase tracking-widest text-primary/60">Business Type</Label>
                    <select id="business" className="w-full h-10 px-3 py-2 bg-primary/5 border-transparent focus:bg-white focus:border-accent rounded-md text-sm outline-none">
                      <option>Small Business</option>
                      <option>Nonprofit</option>
                      <option>Individual</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service" className="text-xs font-bold uppercase tracking-widest text-primary/60">Service Needed</Label>
                  <select id="service" className="w-full h-10 px-3 py-2 bg-primary/5 border-transparent focus:bg-white focus:border-accent rounded-md text-sm outline-none">
                    <option>Bookkeeping</option>
                    <option>Tax Preparation</option>
                    <option>Part-Time Controller</option>
                    <option>Audit Preparation</option>
                    <option>Other / Not Sure</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-primary/60">Your Message</Label>
                  <Textarea id="message" rows={4} placeholder="How can we help you?" className="bg-primary/5 border-transparent focus:bg-white focus:border-accent" />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-xl text-lg">
                  Request a Consultation
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
