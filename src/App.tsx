import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, ArrowRight, Check, MapPin, Bus, Train, Coffee, Sun, Moon, Phone, Mail, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import React, { useState, useEffect, useRef, ReactNode } from 'react';

// Reusable Components
const BackgroundPatterns = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Top Curve */}
      <svg className="absolute top-0 left-0 w-full h-[180vh] opacity-20 dark:opacity-15" viewBox="0 0 1440 1800" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M -100 200 C 300 800, 800 -200, 1600 900" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeDasharray="12 12" />
        <path d="M -50 250 C 350 850, 750 -150, 1650 950" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" />
        <circle cx="450" cy="500" r="8" fill="var(--accent)" opacity="0.5" />
        <circle cx="1100" cy="700" r="12" fill="var(--accent)" opacity="0.3" />
      </svg>

      {/* Middle Curve */}
      <svg className="absolute top-[150vh] left-0 w-full h-[220vh] opacity-25 dark:opacity-15" viewBox="0 0 1440 2200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M 1540 100 C 1000 1000, 400 400, -100 1900" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeDasharray="15 20" />
        <path d="M 1590 150 C 1050 1050, 350 450, -50 1950" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="800" cy="900" r="16" fill="var(--accent)" opacity="0.2" />
      </svg>

      {/* Bottom Curve */}
      <svg className="absolute bottom-0 left-0 w-full h-[200vh] opacity-20 dark:opacity-15" viewBox="0 0 1440 2000" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M -100 300 C 500 1200, 900 600, 1540 1700" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 8" />
        <path d="M -50 350 C 550 1250, 850 650, 1590 1750" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" />
        <circle cx="300" cy="1100" r="10" fill="var(--accent)" opacity="0.4" />
        <circle cx="1200" cy="1400" r="6" fill="var(--accent)" opacity="0.6" />
      </svg>
    </div>
  );
};

const SectionHeadline = ({ title, highlight }: { title: string; highlight?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8 }}
    className="mb-12 md:mb-20 space-y-4"
  >
    <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-brand-text leading-[1.1]">
      {title} <span className="text-brand-accent italic pr-4">{highlight}</span>
    </h2>
  </motion.div>
);

const PrimaryButton = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`bg-brand-accent hover:bg-brand-text text-brand-text-inverted hover:text-brand-bg font-body font-bold text-sm md:text-base px-8 py-4 rounded-full transition-colors duration-300 flex items-center gap-2 cursor-pointer ${className}`}
  >
    {children}
  </motion.button>
);

const OutlineButton = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`border-2 border-brand-border hover:border-brand-accent hover:text-brand-accent text-brand-text font-body font-bold text-sm md:text-base px-8 py-4 rounded-full transition-colors duration-300 flex items-center gap-2 cursor-pointer ${className}`}
  >
    {children}
  </motion.button>
);

export default function App() {
  const { scrollY } = useScroll();

  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-accent selection:text-brand-text-inverted font-body relative overflow-x-hidden">
      <BackgroundPatterns />

      {/* Navigation */}
      <nav className={`fixed left-1/2 -translate-x-1/2 z-50 flex items-center justify-between transition-all duration-500 group overflow-hidden ${isScrolled
        ? 'top-4 w-[90%] max-w-[1200px] h-16 px-6 md:px-10 rounded-[1.5rem] shadow-xl'
        : 'top-6 w-[95%] max-w-[1400px] h-20 px-8 md:px-12 rounded-[2rem] shadow-2xl'
        } glass-nav border border-brand-border`}>
        <div className="absolute inset-0 z-[-1] opacity-20 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, -20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-50%] left-[-20%] w-[60%] h-[200%] bg-brand-accent/30 rounded-full blur-[80px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -40, 0],
              y: [0, 30, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[-50%] right-[-10%] w-[50%] h-[180%] bg-brand-accent/20 rounded-full blur-[60px]"
          />
        </div>

        <div className="text-2xl font-display font-bold tracking-tighter text-brand-text cursor-pointer relative group/logo">
          luminos<span className="text-brand-accent">.</span>interior
          <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-accent transition-all duration-300 group-hover/logo:w-full" />
        </div>

        <div className="hidden lg:flex items-center gap-10 text-sm font-semibold tracking-wide">
          {['Interiors', 'Projects & Prices', 'Architecture', 'Location', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().split(' ')[0]}`}
              className="relative py-2 opacity-70 hover:opacity-100 transition-all duration-300 group/nav"
            >
              {item}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-brand-accent rounded-full scale-0 group-hover/nav:scale-100 transition-transform duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 relative z-[200]">
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-text hover:bg-brand-surface transition-all duration-300 cursor-pointer relative overflow-hidden group/theme"
          >
            <motion.div
              animate={{ rotate: isDark ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.div>
            <div className="absolute inset-0 bg-brand-accent/10 translate-y-full group-hover/theme:translate-y-0 transition-transform duration-300" />
          </button>
          <PrimaryButton className="hidden md:flex py-2.5 px-8 relative z-[200] !rounded-2xl">Book Consult</PrimaryButton>
          <button className="lg:hidden text-brand-text p-2 hover:bg-brand-surface rounded-lg transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen pt-20 px-6 md:px-12 flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
        </div>

        <div className="relative z-20 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col pt-12 md:pt-0"
          >
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-display text-brand-accent font-bold tracking-widest uppercase mb-4 text-sm md:text-base flex items-center gap-3"
            >
              <div className="w-8 h-[1px] bg-brand-accent" />
              New Standard of Living
            </motion.h3>
            <h1 className="font-display text-5xl sm:text-6xl md:text-[6rem] xl:text-[7rem] font-bold text-brand-text leading-[0.9] tracking-tighter mb-8 drop-shadow-2xl">
              Stick around!<br />
              It's <span className="italic text-brand-accent drop-shadow-[0_0_15px_rgba(var(--accent-rgb),0.5)]">Luminos</span>
            </h1>
            <p className="text-xl md:text-2xl font-semibold max-w-xl mb-10 leading-relaxed text-brand-text drop-shadow-sm">
              Design dreams, build legacies. Explore elite interiors and prime real estate construction with unmatched quality.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <PrimaryButton className="w-full sm:w-auto justify-center group overflow-hidden relative shadow-lg">
                <span className="relative z-10 flex items-center gap-2">Find Your Space <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </PrimaryButton>
              <motion.a
                href="#interiors"
                animate={{
                  textShadow: [
                    "0 0 8px var(--accent)",
                    "0 0 20px var(--accent), 0 0 30px var(--accent)",
                    "0 0 8px var(--accent)"
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 font-display font-bold uppercase tracking-widest text-sm cursor-pointer ml-0 sm:ml-4 text-brand-text hover:text-brand-accent transition-colors"
              >
                Begin the Journey <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Image Slider/Hero Graphic */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative h-[50vh] md:h-[70vh] w-full rounded-3xl overflow-hidden border border-brand-border shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] mt-8 lg:mt-0"
          >
            <motion.img
              src="https://plain-apac-prod-public.komododecks.com/202605/11/L842onlYKaxysd96xyGY/image.jpg"
              alt="Blueprint to Reality"
              className="absolute inset-0 w-full h-[120%] object-cover -top-[10%]"
            />

            {/* Decorative Elements */}
            <div className="absolute bottom-8 right-8 bg-brand-bg opacity-90 backdrop-blur-md p-6 rounded-2xl border border-brand-border hidden md:block">
              <div className="text-3xl font-display font-bold text-brand-text mb-2">15+</div>
              <div className="text-brand-text opacity-70 text-sm">Years of Excellence</div>
            </div>
          </motion.div>
        </div>

        {/* Animated scrolling indicator */}
        <motion.a
          href="#interiors"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[1px] h-16 bg-gradient-to-b from-brand-accent to-transparent cursor-pointer z-30"
        />
      </section>

      {/* Features Grid like "Get a taste of life" */}
      <section id="interiors" className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
        <SectionHeadline title="Get a taste of life at" highlight="Luminos" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            img="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
            title="Elite Interiors"
            desc="Waterproof, termite-proof, PVC and fluted panels."
          />
          <FeatureCard
            img="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800"
            title="Real Estate"
            desc="Prime plots and quality architectural construction."
            delay={0.2}
          />
          <FeatureCard
            img="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
            title="Modern Styling"
            desc="Giving walls a royal makeover with lifetime shine."
            delay={0.4}
          />
          <FeatureCard
            img="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800"
            title="Luxury Estates"
            desc="Everything you need crafted perfectly."
            delay={0.6}
          />
        </div>
      </section>

      {/* Rooms & Prices (Horizontal scrolling section) */}
      <section id="projects" className="py-24 pl-6 md:pl-12 relative overflow-hidden">
        <div className="pr-6 md:pr-12">
          <SectionHeadline title="Find your" highlight="space format" />
        </div>

        {/* Horizontal Scroll Container */}
        <div className="flex overflow-x-auto gap-8 pb-12 pt-4 pr-12 no-scrollbar snap-x snap-mandatory">
          <RoomCard
            type="Interior"
            title="PVC Paneling"
            price="from ₹450/sqft"
            img="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800"
            features={['Waterproof Material', 'Termite-proof', 'Fast Installation', 'Modern Finish']}
          />
          <RoomCard
            type="Construction"
            title="Premium Build"
            price="from ₹2500/sqft"
            img="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800"
            features={['Turnkey Solution', 'Architectural Design', 'Premium Materials', 'Vastu Compliant']}
          />
          <RoomCard
            type="Estate"
            title="Luxury Villa"
            price="from ₹1.2Cr"
            img="https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800"
            features={['Prime Location', '4 Bedrooms', 'Private Garden', 'Smart Home']}
          />
          <RoomCard
            type="Interior"
            title="Fluted Panels"
            price="from ₹650/sqft"
            img="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
            features={['Acoustic Panels', 'Luxury Look', 'Multiple Shades', 'Durable']}
          />
        </div>
      </section>

      {/* Shared Spaces Architecture (Mosaic Grid) */}
      <section id="architecture" className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="mb-16 max-w-3xl">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brand-text mb-6 leading-tight">
            Where bare walls turn into <span className="italic text-brand-accent">royal masterworks.</span>
          </h2>
          <p className="text-xl opacity-70 font-light">
            From deep focus layouts to premium relaxing interiors, our spaces are designed for your absolute comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:h-[800px]">
          {/* Large featured space */}
          <div className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" alt="Living Area" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-8 left-8 bg-brand-surface/80 backdrop-blur-md p-4 rounded-xl">
              <h3 className="font-display text-3xl font-bold text-brand-text mb-2">Living Area</h3>
              <p className="text-brand-text opacity-80">Elegance meeting comfort.</p>
            </div>
          </div>

          {/* Smaller spaces */}
          <div className="relative rounded-2xl overflow-hidden group h-[300px] md:h-auto">
            <img src="https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&q=80&w=800" alt="Modern Kitchen" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-6 left-6 bg-brand-surface/80 backdrop-blur-md p-3 rounded-lg">
              <h3 className="font-display text-xl font-bold text-brand-text mb-1">Modular Kitchens</h3>
              <p className="text-brand-text opacity-80 text-sm">Sleek and functional.</p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden group h-[300px] md:h-auto">
            <img src="https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=800" alt="Bedrooms" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-6 left-6 bg-brand-surface/80 backdrop-blur-md p-3 rounded-lg">
              <h3 className="font-display text-xl font-bold text-brand-text mb-1">Master Bedrooms</h3>
              <p className="text-brand-text opacity-80 text-sm">Quiet relaxation zones.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location / Distances Section */}
      <section id="location" className="py-24 relative z-10">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brand-text mb-8 leading-tight">
              Quality services available <br /> <span className="italic text-brand-accent">across the city</span>
            </h2>

            <div className="space-y-6">
              <DistanceItem icon={<MapPin className="text-brand-accent" />} time="Central" dest="Main City Headquarters" />
              <DistanceItem icon={<Train className="text-brand-accent" />} time="Rapid" dest="Logistics & Material Transport" />
              <DistanceItem icon={<Coffee className="text-brand-accent" />} time="Lounge" dest="Client Meeting Coffee Shops" />
            </div>

            <PrimaryButton className="mt-12">View Coverage Map</PrimaryButton>
          </div>

          <div className="flex-1 w-full">
            <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-brand-border shadow-2xl">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" alt="Map View" className="w-full h-full object-cover" />

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-brand-text-inverted font-bold px-6 py-3 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(250,204,21,0.5)] whitespace-nowrap">
                LUMINOS INTERIOR
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact & CTA */}
      <footer id="contact" className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto relative z-10 border-t border-brand-border/20">
        <div className="flex flex-col items-center text-center mb-20">
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-brand-text mb-8">
            Still have <span className="italic text-brand-accent">questions?</span>
          </h2>
          <p className="text-xl opacity-70 font-light max-w-2xl mb-12">
            We're here to help you build your perfect space. Reach out to our design team and architects today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <PrimaryButton>Book Consultation</PrimaryButton>
            <OutlineButton>Get in touch</OutlineButton>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-20 text-left pt-12 border-t border-brand-border/10">
          {/* Col 1: Brand Info */}
          <div className="space-y-6">
            <div className="text-3xl font-display font-bold text-brand-text">
              luminos<span className="text-brand-accent">.</span>interior
            </div>
            <p className="text-sm opacity-70 font-light leading-relaxed max-w-xs">
              Crafting bespoke luxury living spaces with unmatched elegance. Transforming your conceptual dreams into structural realities.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-text hover:text-brand-accent hover:border-brand-accent transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-text hover:text-brand-accent hover:border-brand-accent transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-text hover:text-brand-accent hover:border-brand-accent transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-text hover:text-brand-accent hover:border-brand-accent transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-lg text-brand-text uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3 text-sm opacity-70">
              <li><a href="#interiors" className="hover:text-brand-accent hover:opacity-100 transition-colors">Interiors</a></li>
              <li><a href="#projects" className="hover:text-brand-accent hover:opacity-100 transition-colors">Projects & Prices</a></li>
              <li><a href="#architecture" className="hover:text-brand-accent hover:opacity-100 transition-colors">Architecture</a></li>
              <li><a href="#location" className="hover:text-brand-accent hover:opacity-100 transition-colors">Location</a></li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="space-y-6 lg:col-span-2">
            <h4 className="font-display font-bold text-lg text-brand-text uppercase tracking-wider">Get in Touch</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center text-brand-accent">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs opacity-60 uppercase tracking-wider">Call Us</div>
                    <a href="tel:+15550199000" className="text-sm font-semibold hover:text-brand-accent transition-colors">+1 (555) 019-9000</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center text-brand-accent">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs opacity-60 uppercase tracking-wider">Email Us</div>
                    <a href="mailto:hello@luminosinterior.com" className="text-sm font-semibold hover:text-brand-accent transition-colors">hello@luminosinterior.com</a>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center text-brand-accent shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs opacity-60 uppercase tracking-wider">Studio Address</div>
                  <address className="text-sm not-italic font-semibold leading-relaxed">
                    123 Luminos Blvd, Suite 400<br />
                    Design District, CA 90210
                  </address>
                </div>
              </div>
            </div>
            <div className="mt-4 p-4 rounded-2xl bg-brand-surface border border-brand-border text-xs opacity-70">
              <span className="font-semibold text-brand-accent">Note:</span> This is a showcase dummy website to demonstrate design layout, aesthetics, and user experience. All phone numbers, emails, addresses, and social links are dummy references.
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-border/20 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm opacity-50 flex gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
          <div className="text-sm opacity-60">
            Created by <a href="https://sitesbysayyad.com/" target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:underline font-semibold">Sites by Sayyad</a>
          </div>
          <div className="text-sm opacity-50">
            © 2026 Luminos Interior. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}

// Sub-components

function FeatureCard({ img, title, desc, delay = 0 }: { img: string, title: string, desc: string, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group cursor-pointer"
    >
      <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 relative border border-brand-border">
        <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
      </div>
      <h3 className="font-display text-2xl font-bold text-brand-text mb-2 group-hover:text-brand-accent transition-colors">{title}</h3>
      <p className="text-brand-text opacity-60 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  )
}

function RoomCard({ type, title, price, img, features }: { type: string, title: string, price: string, img: string, features: string[] }) {
  return (
    <div className="min-w-[320px] md:min-w-[420px] max-w-[420px] snap-center card-hover rounded-[2rem] p-4 flex flex-col relative group border border-brand-border">
      <div className="absolute top-8 left-8 bg-brand-bg opacity-90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-brand-accent z-10 border border-brand-border">
        {type}
      </div>
      <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-8 relative">
        <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="px-4 pb-6 flex-1 flex flex-col">
        <h3 className="font-display text-3xl font-bold text-brand-text mb-2">{title}</h3>
        <p className="text-brand-accent font-display text-xl mb-8 font-semibold">{price}</p>

        <ul className="space-y-3 mb-10 flex-1">
          {features.map((feat, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-brand-text opacity-70">
              <Check className="w-4 h-4 text-brand-accent" /> {feat}
            </li>
          ))}
        </ul>

        <button className="w-full py-4 cursor-pointer rounded-xl font-bold bg-brand-border hover:bg-brand-accent hover:text-brand-text-inverted transition-colors duration-300 border border-brand-border text-brand-text">
          View Details
        </button>
      </div>
    </div>
  )
}

function DistanceItem({ icon, time, dest }: { icon: ReactNode, time: string, dest: string }) {
  return (
    <div className="flex items-center gap-6 p-4 rounded-2xl hover:bg-brand-surface transition-colors border border-transparent hover:border-brand-border cursor-default">
      <div className="w-12 h-12 rounded-full bg-brand-surface flex items-center justify-center shrink-0 border border-brand-border">
        {icon}
      </div>
      <div>
        <div className="font-display font-bold text-2xl text-brand-text">{time}</div>
        <div className="text-sm opacity-60">{dest}</div>
      </div>
    </div>
  )
}
