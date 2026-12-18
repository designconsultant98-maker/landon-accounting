export function Footer() {
  return (
    <footer className="bg-primary pt-24 pb-12 text-white overflow-hidden relative">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Col */}
          <div className="space-y-8">
            <a href="/" className="flex flex-col">
              <span className="text-3xl font-display font-bold text-white tracking-tight leading-none">
                LANDON
              </span>
              <span className="text-xs tracking-[0.4em] text-accent font-medium uppercase mt-1 ml-0.5">
                Accounting
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Providing financial clarity and strategic guidance for small businesses, nonprofits, and individuals for over 20 years.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent transition-colors group">
                <div className="w-4 h-4 bg-white/40 rounded-sm group-hover:bg-primary transition-colors" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent transition-colors group">
                <div className="w-4 h-4 bg-white/40 rounded-sm group-hover:bg-primary transition-colors" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent transition-colors group">
                <div className="w-4 h-4 bg-white/40 rounded-sm group-hover:bg-primary transition-colors" />
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-white/70 hover:text-white transition-colors">Services</a></li>
              <li><a href="#about" className="text-white/70 hover:text-white transition-colors">About Duane</a></li>
              <li><a href="#industries" className="text-white/70 hover:text-white transition-colors">Industries</a></li>
              <li><a href="#testimonials" className="text-white/70 hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services Col */}
          <div>
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-8">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Bookkeeping</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Tax Preparation</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Part-Time Controller</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Audit Prep</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Financial Consulting</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs mb-8">Get In Touch</h4>
            <ul className="space-y-6">
              <li className="flex flex-col">
                <span className="text-xs uppercase font-bold text-white/40 tracking-widest mb-1">Phone</span>
                <a href="tel:425-214-2460" className="text-lg font-bold hover:text-accent transition-colors">425-214-2460</a>
              </li>
              <li className="flex flex-col">
                <span className="text-xs uppercase font-bold text-white/40 tracking-widest mb-1">Email</span>
                <a href="mailto:duane@landonaccounting.com" className="text-sm font-bold hover:text-accent transition-colors break-all">duane@landonaccounting.com</a>
              </li>
              <li className="flex flex-col">
                <span className="text-xs uppercase font-bold text-white/40 tracking-widest mb-1">Hours</span>
                <span className="text-sm">Mon - Fri: 9:00 AM - 5:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Landon Accounting. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs uppercase font-bold tracking-widest text-white/40 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs uppercase font-bold tracking-widest text-white/40 hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
