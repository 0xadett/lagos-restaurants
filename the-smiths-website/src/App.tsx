/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import {
  ArrowDown,
  Instagram,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Star,
  Clock,
  MapPin,
  Phone,
  Mail
} from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 bg-bg-light/80 backdrop-blur-xl border-b border-text-dark/10 shadow-sm transition-all duration-300">
    <div className="w-full flex items-stretch h-[80px] overflow-x-auto no-scrollbar">
      <a href="#" className="drizzle-nav-item min-w-[120px] px-6 border-r border-text-dark/10 font-medium">HOME</a>
      <div className="drizzle-nav-item border-r border-text-dark/10 cursor-pointer group flex items-center gap-2 font-medium px-6 min-w-[160px]">
        OUR MENU <ChevronDown size={12} className="opacity-60" />
      </div>
      <a href="#" className="drizzle-nav-item min-w-[140px] px-6 border-r border-text-dark/10 font-medium">ABOUT US</a>

      <div className="flex-grow flex items-center justify-center border-r border-text-dark/10 px-8 min-w-[200px]">
        <img
          src="https://www.thesmiths.ng/wp-content/uploads/2023/04/The-Smiths-Logo-3-02-1.png"
          alt="The Smiths Logo"
          className="h-10 md:h-12 w-auto object-contain filter drop-shadow-[0_0_1px_rgba(4,23,56,0.3)] contrast-125"
          referrerPolicy="no-referrer"
          fetchPriority="high"
        />
      </div>

      <a href="#" className="drizzle-nav-item min-w-[140px] px-6 border-r border-text-dark/10 font-medium">GALLERY</a>
      <div className="drizzle-nav-item border-r border-text-dark/10 cursor-pointer group flex items-center gap-2 font-medium px-6 min-w-[180px]">
        RESERVATIONS <ChevronDown size={12} className="opacity-60" />
      </div>
      <a href="#contact" className="drizzle-nav-item min-w-[120px] px-6 font-medium">CONTACT</a>
    </div>
  </nav>
);

const Hero = () => (
  <>
    <section className="relative w-full min-h-[50vh] pt-[120px] md:pt-[160px] pb-24 md:pb-32 bg-bg-light flex flex-col items-center justify-center">
      <div className="inline-block px-5 py-2 rounded-[40px] border border-text-dark/40 mb-8 text-[10px] md:text-[11px] font-sans text-text-dark bg-transparent">
        Made with <span className="font-extrabold">Love</span>, Served with <span className="font-extrabold">Joy</span>
      </div>

      <motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center text-text-dark px-4"
        style={{ fontSize: "clamp(3rem, 7vw, 7.5rem)", lineHeight: 0.95 }}
      >
        Experience the<br />Language of Taste
      </motion.h1>
      <p className="mt-8 text-text-dark/80 font-serif text-lg md:text-xl max-w-2xl text-center px-6 leading-relaxed">
        Where every flavor tells a story. An unforgettable, highly-exclusive culinary journey deep in the heart of Lagos.
      </p>
    </section>

    <div className="relative w-full h-[50vh] min-h-[400px] lg:min-h-[450px] z-10 bg-bg-light">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
        <button aria-label="Reserve A Table" className="rounded-full bg-[#B93826] text-white w-28 h-28 md:w-40 md:h-40 flex flex-col items-center justify-center gap-2 border-[6px] md:border-[8px] border-bg-light shadow-xl hover:scale-105 hover:bg-[#A32F1F] hover:shadow-2xl transition-all duration-300 outline-none focus-visible:ring-4 focus-visible:ring-cta">
          <ArrowDown size={14} className="opacity-80" />
          <span className="text-[10px] md:text-[12px] font-sans uppercase tracking-[0.2em] font-medium leading-[1.2] text-center">Reserve Your<br />Escape</span>
        </button>
      </div>
      <img
        src="/hero-wide-navy-8k.png"
        alt="Incredibly sharp 8K view of beautifully arranged tables ready for reservation at The Smiths"
        className="w-full h-full object-cover object-[center_80%]"
        referrerPolicy="no-referrer"
        fetchPriority="high"
      />
    </div>
  </>
);

const About = () => (
  <section className="py-24 px-6 bg-bg-light">
    <div className="max-w-4xl mx-auto text-center space-y-12">
      <div className="space-y-8">
        <div className="pill-label mb-2 mx-auto inline-block border-text-dark/20 text-text-dark bg-transparent">Crafted for the Connoisseur</div>
        <h2 className="mb-8 font-serif text-3xl md:text-5xl text-text-dark tracking-tight">Beyond Dining. An Immersive Sensory Celebration.</h2>

        <p className="text-xl md:text-2xl font-serif leading-relaxed text-text-dark/80">
          The Smiths philosophy is inspired by a melting pot of cultures. From Asian to Mediterranean going across the world to Latin American dishes. Embracing the importance of slowing down and enjoying the moment.
        </p>

        <p className="text-xl md:text-2xl font-serif leading-relaxed text-text-dark/80">
          Our menu is simply born from our devotion to quality, simplicity and purity. We revisit Mediterranean, Japanese and Latin American dishes, cooking techniques and methodologies by infusing our modern twist.
        </p>

        <p className="text-xl md:text-2xl font-serif leading-relaxed text-text-dark/80">
          Our approach is to highlight the ingredients with minimal manipulation, while creating a cohesion between all cultures.
        </p>
      </div>

      <div className="pt-12 flex justify-center md:justify-start">
        <div className="font-accent text-6xl md:text-[80px] text-primary tracking-normal leading-[1.2] font-normal drop-shadow-sm">
          Executive Chef: Taiwo Smith
        </div>
      </div>
    </div>
  </section>
);

const HouseRules = () => (
  <section className="py-24 px-6 bg-text-dark text-bg-light overflow-hidden">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
      <div className="order-2 lg:order-1">
        <div className="aspect-square rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&q=80&w=1000"
            alt="Atmosphere"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </div>
      </div>
      <div className="space-y-8 order-1 lg:order-2">
        <div className="pill-label border-white/20 inline-block text-white bg-white/10 shadow-none">The Experience</div>
        <h2>House Rules & Etiquette</h2>
        <p className="text-bg-light/70 max-w-md">
          To maintain the sophisticated atmosphere of our Kitchen + Cocktail Room, we kindly ask our guests to observe our house rules. We prioritize comfort, elegance, and the art of fine dining.
        </p>
        <ul className="space-y-4 text-sm font-medium">
          <li className="flex items-center gap-4 border-b border-white/10 pb-4">
            <span className="text-primary font-bold">01</span> Smart Casual Dress Code
          </li>
          <li className="flex items-center gap-4 border-b border-white/10 pb-4">
            <span className="text-primary font-bold">02</span> Respectful Noise Levels
          </li>
          <li className="flex items-center gap-4 border-b border-white/10 pb-4">
            <span className="text-primary font-bold">03</span> Reservation Policy
          </li>
        </ul>
        <button className="px-8 py-3 rounded-full bg-white text-text-dark font-semibold hover:bg-bg-light active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 outline-none hover:shadow-lg">View Full House Rules</button>
      </div>
    </div>
  </section>
);

const MenuSection = () => {
  const categories = [
    { title: "BRUNCH", items: ["Signature Omelettes", "Artisan Toasts", "Fresh Pressed Juices"], color: "bg-text-dark text-bg-light border border-white/10 shadow-xl backdrop-blur-md" },
    { title: "LUNCH/DINNER", items: ["Prime Steaks", "Luxe Pastas", "Chef's Specials"], color: "bg-white/60 text-text-dark border border-white/40 shadow-lg backdrop-blur-md" },
    { title: "BAR", items: ["Craft Cocktails", "Signature Serves", "Premium Spirits"], color: "bg-text-dark text-bg-light border border-white/10 shadow-xl backdrop-blur-md" },
    { title: "WINE", items: ["Exclusive Selection", "Fine Vintages", "Private Reserve"], color: "bg-white/60 text-text-dark border border-white/40 shadow-lg backdrop-blur-md" },
    { title: "VEGAN", items: ["Plant-Based Bowls", "Vegan Pastas", "Organic Salads"], color: "bg-text-dark text-bg-light border border-white/10 shadow-xl backdrop-blur-md" },
    { title: "DESSERT", items: ["Decadent Cakes", "Artisan Gelato", "Seasonal Tarts"], color: "bg-white/60 text-text-dark border border-white/40 shadow-lg backdrop-blur-md" },
  ];

  return (
    <section className="py-24 px-6 bg-bg-light relative">
      {/* Decorative Blob */}
      <div className="absolute top-40 left-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <div className="pill-label mb-6 inline-block">Culinary Mastery</div>
            <h2 className="tracking-tight">Exceptional &<br />Delicious Cuisine</h2>
            <p className="text-text-dark/70 max-w-lg mt-6 font-serif text-lg leading-relaxed">
              Sourced locally. Crafted masterfully. Each dish on our menu is an architectural wonder designed to challenge the palate and profoundly delight the senses.
            </p>
          </div>
          <div className="flex gap-4">
            <button aria-label="Previous categories" className="w-12 h-12 rounded-full border border-text-dark/20 text-text-dark flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 active:scale-95 focus-visible:ring-2 focus-visible:ring-primary outline-none shadow-sm hover:shadow-md">
              <ChevronLeft size={20} />
            </button>
            <button aria-label="Next categories" className="w-12 h-12 rounded-full border border-text-dark/20 text-text-dark flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 active:scale-95 focus-visible:ring-2 focus-visible:ring-primary outline-none shadow-sm hover:shadow-md">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className={`p-10 rounded-2xl flex flex-col justify-between min-h-[360px] cursor-pointer transition-shadow hover:shadow-2xl ${cat.color}`}
            >
              <div className="space-y-6">
                <div className="text-xl font-serif text-center md:text-left tracking-widest">{cat.title}</div>
                <div className="space-y-4">
                  {cat.items.map((item, j) => (
                    <div key={j} className="text-lg font-serif border-b border-current/10 pb-4 flex justify-between items-center group-hover:border-current/20 transition-colors">
                      {item}
                      <ChevronRight size={16} className="opacity-40 group-hover:opacity-100 group-hover:text-primary transition-all duration-300" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-[10px] uppercase font-bold tracking-widest mt-8 flex items-center gap-2">
                View Full Menu <ArrowDown size={12} className="-rotate-90" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => (
  <section className="py-24 px-6 bg-bg-light overflow-hidden relative">
    {/* Decorative Blob */}
    <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

    <div className="max-w-7xl mx-auto z-10 relative">
      <div className="grid lg:grid-cols-3 gap-12 items-center">
        <div className="lg:col-span-1">
          <div className="pill-label mb-6 inline-block">Press & Praise</div>
          <h2>The Critics Agree</h2>
          <p className="text-text-dark/70 font-serif mt-4 text-lg">Don't just take our word for it. Hear from the culinary elite and our most distinguished guests.</p>
        </div>

        <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
          {[
            { name: "Daniel Johnson", role: "Food & Culture Critic", text: "Every bite was a burst of flavor! The ambiance, service, and presentation were flawless. An absolute masterclass in modern dining.", rating: 5 },
            { name: "Sophia Lee", role: "Lifestyle Editor", text: "You can tell they use only the most premium, untethered ingredients. Highly recommend the chef's signature. A true Lagos gem.", rating: 5 }
          ].map((t, i) => (
            <div key={i} className={`p-10 rounded-2xl transition-all duration-300 hover:-translate-y-1 ${i === 1 ? 'bg-text-dark text-bg-light shadow-xl border border-white/10 backdrop-blur-md' : 'bg-white/60 border border-text-dark/10 shadow-lg backdrop-blur-md text-text-dark'}`}>
              <div className="flex gap-1 mb-6 text-cta">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} fill={j < Math.floor(t.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="text-lg mb-8 italic">"{t.text}"</p>
              <div>
                <div className="font-bold text-lg">{t.name}</div>
                <div className="text-xs uppercase tracking-widest font-bold opacity-70 mt-2 text-primary">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const VisitUs = () => (
  <section className="py-24 px-6 bg-white relative">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
      <div className="space-y-12">
        <div>
          <h2 className="text-5xl md:text-6xl font-serif text-text-dark leading-tight uppercase mb-4">
            Visit Us In
            <br />
            <span className="text-primary italic">Lagos</span>
          </h2>
        </div>

        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="w-12 h-12 shrink-0 bg-text-dark text-bg-light rounded-xl flex items-center justify-center">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-sans tracking-widest uppercase text-text-dark mb-2">Address</h3>
              <p className="text-lg text-text-dark/80 font-serif leading-relaxed">
                16 Akin Adesola St,<br />
                Victoria Island, Lagos
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 shrink-0 bg-text-dark text-bg-light rounded-xl flex items-center justify-center">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-sans tracking-widest uppercase text-text-dark mb-2">Phone</h3>
              <p className="text-lg text-text-dark/80 font-serif leading-relaxed">
                0916-641-4521<br />
                0916-641-4520
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border-[12px] border-text-dark bg-text-dark relative">
        <iframe
          title="The Smiths Google Maps Location"
          src="https://www.google.com/maps/d/embed?mid=1GVTSjaTA51HMCsAWf9zCOVUiSr_7cgw&ehbc=2E312F"
          className="absolute top-[-70px] left-0 w-full"
          style={{ height: 'calc(100% + 70px)', border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="bg-[#030e21] text-bg-light pt-24 pb-12 px-6 relative overflow-hidden">
    <div className="max-w-7xl mx-auto z-10 relative">
      <div className="grid md:grid-cols-3 gap-12 lg:gap-16 items-start mb-20 text-center md:text-left">

        {/* Left: Contact & Social */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-widest font-bold text-bg-light">Contact</h4>
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm opacity-90"><MapPin size={18} className="text-primary shrink-0" /> <span className="text-left">16 Akin Adesola St, VI, Lagos</span></div>
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm opacity-90"><Phone size={18} className="text-primary shrink-0" /> <span>0916-641-4521</span></div>
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm opacity-90"><Mail size={18} className="text-primary shrink-0" /> <span>hello@thesmiths.ng</span></div>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm uppercase tracking-widest font-bold text-bg-light">Follow Us</h4>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="https://www.instagram.com/thesmiths.ng/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-12 h-12 rounded-full border border-bg-light/20 flex items-center justify-center hover:bg-primary transition-all duration-300"><Instagram size={20} /></a>
            </div>
          </div>
        </div>

        {/* Center: Logo */}
        <div className="flex justify-center items-center py-8 md:py-0">
          <img
            src="https://www.thesmiths.ng/wp-content/uploads/2023/04/The-Smiths-Logo-3-02-1.png"
            alt="The Smiths Logo"
            className="w-56 md:w-80 max-w-[80vw] h-auto object-contain brightness-0 invert opacity-100 filter drop-shadow-[0_0_1px_rgba(255,255,255,0.8)]"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </div>

        {/* Right: Open Hours */}
        <div className="space-y-6 md:pl-16">
          <h4 className="text-sm uppercase tracking-widest font-bold mb-8 text-bg-light">Open At</h4>
          <div className="space-y-4 text-[13px] tracking-wide">
            <div className="border-b border-bg-light/10 pb-4 flex justify-between">
              <span className="opacity-90 font-bold">Mon</span>
              <span className="font-serif italic opacity-90">9:00 AM - 11:00 PM</span>
            </div>
            <div className="border-b border-bg-light/10 pb-4 flex justify-between">
              <span className="opacity-90 font-bold">Tue</span>
              <span className="font-serif italic opacity-90">9:00 AM - 11:00 PM</span>
            </div>
            <div className="border-b border-bg-light/10 pb-4 flex justify-between">
              <span className="opacity-90 font-bold">Wed</span>
              <span className="font-serif italic opacity-90">9:00 AM - 11:00 PM</span>
            </div>
            <div className="border-b border-bg-light/10 pb-4 flex justify-between">
              <span className="opacity-90 font-bold">Thu</span>
              <span className="font-serif italic opacity-90">9:00 AM - 11:00 PM</span>
            </div>
            <div className="border-b border-bg-light/10 pb-4 flex justify-between">
              <span className="opacity-90 font-bold">Fri</span>
              <span className="font-serif italic opacity-90">9:00 AM - 11:00 PM</span>
            </div>
            <div className="border-b border-bg-light/10 pb-4 flex justify-between text-primary">
              <span className="font-bold">Sat</span>
              <span className="font-serif italic">9:00 AM - 11:00 PM</span>
            </div>
            <div className="border-b border-bg-light/10 pb-4 flex justify-between text-primary">
              <span className="font-bold">Sun</span>
              <span className="font-serif italic">9:00 AM - 11:00 PM</span>
            </div>
          </div>
        </div>

      </div>

      <div className="pt-8 border-t border-bg-light/10 text-center text-[10px] tracking-[0.2em] uppercase opacity-50">
        © 2026 THE SMITHS. ALL RIGHTS RESERVED.
      </div>
    </div>
  </footer>
);

const Gallery = () => {
  const images = [
    { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800", label: "Seafood" },
    { src: "https://images.unsplash.com/photo-1476502721181-883f82b24846?auto=format&fit=crop&q=80&w=800", label: "Burger" },
    { src: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800", label: "Rice & Meat" },
    { src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800", label: "Salad & Soup" },
  ];

  return (
    <section className="py-24 px-6 bg-text-dark text-bg-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="pill-label border border-white/20 mb-6 bg-white/5 text-white shadow-none">A Feast for the Eyes</div>
          <h2>Taste the vibes through our gallery</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden group"
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-text-dark/90 via-text-dark/20 to-transparent">
                <div className="text-sm font-bold uppercase tracking-[0.2em] transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">{img.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EventsAndGifts = () => (
  <section className="py-24 px-6 bg-bg-light relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 z-10 relative">
      <div className="bg-white/60 backdrop-blur-xl border border-white/40 p-16 rounded-3xl space-y-8 shadow-xl hover:-translate-y-1 transition-transform duration-300">
        <div className="pill-label border-text-dark/10 inline-block bg-white/40 text-text-dark">Exclusive Venue Hire</div>
        <h3>Private Dining</h3>
        <p className="text-text-dark/70 text-lg">From intimate, highly-exclusive dinners to high-profile corporate gatherings, our space provides the breathtaking, secluded backdrop necessary for your most important moments.</p>
        <button className="pill-button mt-4 shadow-md bg-cta text-white active:scale-95 focus-visible:ring-2 focus-visible:ring-cta focus-visible:outline-none touch-manipulation">Enquire Now</button>
      </div>
      <div className="bg-text-dark/95 backdrop-blur-xl border border-white/10 text-bg-light p-16 rounded-3xl space-y-8 shadow-2xl hover:-translate-y-1 transition-transform duration-300">
        <div className="pill-label border-white/20 inline-block text-white bg-white/10 shadow-none">The Smiths Black Card</div>
        <h3>Corporate Gifting</h3>
        <p className="text-bg-light/70 text-lg">Share the raw exclusivity of The Smiths experience with your highest value clients and loved ones. A gesture of undeniable, absolute luxury.</p>
        <button className="px-8 py-3.5 mt-4 rounded-full bg-white text-text-dark font-semibold hover:bg-bg-light active:scale-95 transition-all focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:outline-none shadow-md touch-manipulation">Purchase Access</button>
      </div>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <HouseRules />
      <MenuSection />
      <Gallery />
      <EventsAndGifts />
      <Testimonials />
      <VisitUs />
      <Footer />
    </div>
  );
}
