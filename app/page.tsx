"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Phone, Building, Scale, Home, Users, 
  MessageSquare, Briefcase, Award, Target, ShieldCheck, 
  MessageCircle, TrendingUp, Star, MapPin, Mail, ChevronRight 
} from "lucide-react";

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// --- Data ---
const practiceAreas = [
  { icon: Building, title: "Corporate Law", desc: "Expert guidance for businesses, mergers, and corporate governance." },
  { icon: Scale, title: "Civil Litigation", desc: "Strategic representation in high-stakes civil disputes and lawsuits." },
  { icon: Home, title: "Property & Real Estate", desc: "Navigating complex property transactions and land disputes." },
  { icon: Users, title: "Family Law", desc: "Discreet, compassionate handling of sensitive family legal matters." },
  { icon: MessageSquare, title: "Legal Consultation", desc: "Proactive legal advice to protect your personal and business interests." },
  { icon: Briefcase, title: "Business Disputes", desc: "Efficient resolution of partnership and commercial conflicts." }
];

const testimonials = [
  { name: "Mamar Ali", text: "I had an exceptional experience with Elixir Law Firm. Their team demonstrated professionalism, deep legal knowledge, and genuine dedication to my case." },
  { name: "Sami Chaudhary", text: "Elixirs Law Firm exemplifies excellence, integrity, and dedication in the legal profession. Highly recommended for any complex legal matters." }
];

const features = [
  { icon: Award, title: "Highly Professional Lawyers" },
  { icon: Target, title: "Client-Focused Strategy" },
  { icon: ShieldCheck, title: "Trusted Legal Experts" },
  { icon: MessageCircle, title: "Transparent Communication" },
  { icon: TrendingUp, title: "Proven Track Record" }
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Scroll handler for navbar
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Testimonial auto-slider
  useEffect(() => {
    const timer = setInterval(() => setCurrentTestimonial((p) => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="relative overflow-hidden selection:bg-gold selection:text-black">
      
      {/* NAVIGATION */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/70 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="font-serif text-2xl tracking-wider text-white">
            THE <span className="text-gold">ELIXIRS</span>
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium text-gray-300">
            {['Practice Areas', 'About', 'Reviews', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-gold transition-colors duration-300">
                {item}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 flex flex-col items-center py-6 gap-6 md:hidden"
            >
              {['Practice Areas', 'About', 'Reviews', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg uppercase tracking-widest text-gray-300 hover:text-gold">
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 bg-gradient-to-b from-navy via-background to-background">
        {/* Subtle background noise/texture overlay could go here */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-navy/40 via-background to-background pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
              <div className="h-[1px] w-12 bg-gold"></div>
              <span className="text-gold uppercase tracking-widest text-sm font-semibold">Bahria Town, Rawalpindi</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
              Elite Legal Representation <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-dark italic">Expect Excellence.</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
              Trusted by clients for professional, strategic, and results-driven legal services. We protect your interests with uncompromising integrity.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-gold hover:bg-gold-dark text-black px-8 py-4 rounded font-semibold tracking-wide transition-all duration-300 text-center flex items-center justify-center gap-2">
                Book Consultation <ChevronRight size={18} />
              </a>
              <a href="tel:+923124604786" className="border border-white/20 hover:border-gold text-white px-8 py-4 rounded font-semibold tracking-wide transition-all duration-300 text-center flex items-center justify-center gap-2">
                <Phone size={18} /> Call Now
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block relative"
          >
            <div className="absolute inset-0 bg-gold/5 blur-3xl rounded-full"></div>
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-2xl shadow-2xl">
              <h3 className="font-serif text-2xl text-white mb-6 border-b border-white/10 pb-4">Direct Contact</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-gold/10 p-3 rounded-full text-gold"><Phone size={24} /></div>
                  <div>
                    <p className="text-sm text-gray-400">24/7 Availability</p>
                    <p className="text-xl text-white font-medium">+92 312 4604786</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-gold/10 p-3 rounded-full text-gold"><MapPin size={24} /></div>
                  <div>
                    <p className="text-sm text-gray-400">Main Office</p>
                    <p className="text-white">Civic Center, Bahria Town</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.h2 variants={fadeInUp} className="text-4xl font-serif text-white mb-6">A Legacy of <span className="text-gold italic">Integrity</span></motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-400 leading-relaxed mb-8 text-lg">
                THE ELIXIRS LAW FIRM is a highly respected legal practice in Bahria Town, Rawalpindi, known for professionalism, integrity, and exceptional legal expertise. With a reputation built on client trust and successful outcomes, the firm provides strategic legal solutions tailored to each client&apos;s unique needs.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-serif text-white mb-2">15<span className="text-gold">+</span></div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Years Experience</div>
                </div>
                <div>
                  <div className="text-4xl font-serif text-white mb-2">500<span className="text-gold">+</span></div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Cases Won</div>
                </div>
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} className="relative">
              <div className="absolute -inset-4 border border-gold/30 translate-x-4 translate-y-4"></div>
              <div className="bg-navy p-10 relative z-10 border border-white/5">
                <QuoteIcon className="text-gold/20 w-16 h-16 absolute top-6 right-6" />
                <h3 className="text-2xl font-serif text-white mb-4">Our Mission</h3>
                <p className="text-gray-300 italic leading-relaxed">
                  "To deliver unparalleled legal advocacy, maintaining the highest ethical standards while relentlessly pursuing the best possible outcomes for our clients in Rawalpindi and beyond."
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section id="practice-areas" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl font-serif text-white mb-4">Areas of Practice</motion.h2>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="w-24 h-1 bg-gold mx-auto mb-6"></motion.div>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-gray-400">Comprehensive legal expertise across multiple disciplines to protect your rights and assets.</motion.p>
          </div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {practiceAreas.map((area, idx) => (
              <motion.div 
                key={idx} variants={fadeInUp}
                className="group bg-surface border border-white/5 p-8 rounded-lg hover:border-gold/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(212,175,55,0.05)] cursor-pointer"
              >
                <area.icon className="w-10 h-10 text-gold mb-6 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                <h3 className="text-xl font-serif text-white mb-3">{area.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{area.desc}</p>
                <div className="flex items-center text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-4 group-hover:translate-x-0">
                  Learn More <ChevronRight size={16} className="ml-1" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US & REVIEWS */}
      <section id="reviews" className="py-24 bg-navy relative border-y border-white/5">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16">
          
          {/* Why Choose Us */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={fadeInUp} className="text-3xl font-serif text-white mb-8">Why Partner With Us?</motion.h2>
            <div className="space-y-6">
              {features.map((feature, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="flex items-center gap-4">
                  <div className="bg-gold/10 p-2 rounded text-gold">
                    <feature.icon size={20} />
                  </div>
                  <span className="text-gray-200 font-medium">{feature.title}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Testimonials */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-background border border-white/10 p-10 rounded-xl flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-8 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/10">
              <Star className="text-gold fill-gold w-4 h-4" />
              <span className="text-sm font-medium text-white">5.0/5 from 67 Google Reviews</span>
            </div>

            <div className="relative h-48">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <p className="text-xl text-gray-300 italic mb-6 leading-relaxed">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <p className="text-gold font-serif text-lg">— {testimonials[currentTestimonial].name}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Carousel Dots */}
            <div className="flex gap-2 mt-4">
              {testimonials.map((_, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${idx === currentTestimonial ? "bg-gold w-6" : "bg-white/20"}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info & Map */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.h2 variants={fadeInUp} className="text-4xl font-serif text-white mb-6">Request a Consultation</motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-400 mb-10">Our legal team is ready to evaluate your case. Reach out to schedule a confidential consultation at our Rawalpindi office.</motion.p>
              
              <motion.div variants={fadeInUp} className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold mt-1" />
                  <div>
                    <h4 className="text-white font-medium mb-1">Office Address</h4>
                    <p className="text-gray-400 text-sm">Civic Center, Bahria Town<br/>Rawalpindi, 46220, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-gold mt-1" />
                  <div>
                    <h4 className="text-white font-medium mb-1">Phone</h4>
                    <a href="tel:+923124604786" className="text-gray-400 text-sm hover:text-gold transition">+92 312 4604786</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-gold mt-1" />
                  <div>
                    <h4 className="text-white font-medium mb-1">Email</h4>
                    <a href="mailto:info@elixirslaw.com" className="text-gray-400 text-sm hover:text-gold transition">info@elixirslaw.com</a>
                  </div>
                </div>
              </motion.div>

              {/* Styled Map Embed */}
              <motion.div variants={fadeInUp} className="w-full h-48 rounded-lg overflow-hidden border border-white/10">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3325.2667104764817!2d73.1118!3d33.5463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfed0000000000%3A0x0!2sCivic%20Center%20Bahria%20Town!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
                  width="100%" height="100%" style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }} 
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </motion.div>

            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-surface border border-white/5 p-8 rounded-xl">
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Form submitted successfully! We will contact you soon."); }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                    <input required type="text" className="w-full bg-background border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                    <input required type="tel" className="w-full bg-background border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="+92 300 0000000" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                  <input required type="email" className="w-full bg-background border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="john@example.com" />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Legal Issue</label>
                  <select className="w-full bg-background border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors appearance-none">
                    <option>Corporate Law</option>
                    <option>Civil Litigation</option>
                    <option>Property & Real Estate</option>
                    <option>Family Law</option>
                    <option>Other Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Message Details</label>
                  <textarea required rows={4} className="w-full bg-background border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors resize-none" placeholder="Briefly describe your situation..."></textarea>
                </div>

                <button type="submit" className="w-full bg-gold hover:bg-gold-dark text-black font-semibold py-4 rounded transition-colors duration-300">
                  Request Consultation
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050505] pt-16 border-t border-gold/20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 pb-12">
          <div>
            <div className="font-serif text-2xl tracking-wider text-white mb-4">
              THE <span className="text-gold">ELIXIRS</span>
            </div>
            <p className="text-gray-500 text-sm mb-6 max-w-sm">Legal Excellence. Proven Results. Providing elite representation for complex legal matters in Rawalpindi.</p>
          </div>
          
          <div>
            <h4 className="text-white font-serif mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#practice-areas" className="hover:text-gold transition">Practice Areas</a></li>
              <li><a href="#about" className="hover:text-gold transition">About The Firm</a></li>
              <li><a href="#reviews" className="hover:text-gold transition">Client Reviews</a></li>
              <li><a href="#contact" className="hover:text-gold transition">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Civic Center, Bahria Town, Rawalpindi</li>
              <li>+92 312 4604786</li>
              <li>info@elixirslaw.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 py-6 text-center">
          <p className="text-xs text-gray-600">© 2024 THE ELIXIRS LAW FIRM. All rights reserved.</p>
        </div>
      </footer>

      {/* FLOATING MOBILE CTA */}
      <a href="tel:+923124604786" className="md:hidden fixed bottom-6 right-6 bg-gold text-black p-4 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] z-50">
        <Phone size={24} />
      </a>

    </main>
  );
}

// Quick SVG Icon for the quote mark in About section
function QuoteIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  );
}