import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X, Instagram, Facebook, Phone, MapPin, Clock, ChevronRight, Star, Quote } from "lucide-react";

// --- Types ---

interface MenuItem {
  name: string;
  description: string;
  price: string;
  tag?: string;
  priceAlt?: string;
  priceAltLabel?: string;
  note?: string;
}

interface MenuCategory {
  name: string;
  subtitle?: string;
  items: MenuItem[];
}

// --- Menu Data (from SLoW's actual menu) ---

const MENU_DATA: MenuCategory[] = [
  {
    name: "Appetizers",
    items: [
      {
        name: "Black Bean Tacos",
        tag: "V",
        description: "Black beans stew, feta cheese, sprouts, finished with cilantro aioli & pickled jalapeño.",
        price: "12,200",
        note: "3 per order"
      },
      {
        name: "Rock Shrimp Tacos",
        description: "Homemade tortillas, cajun rock prawns, fresh salsa & guac.",
        price: "14,600",
        note: "3 per order"
      },
      {
        name: "Anticucho",
        description: "Beef tenderloin skewers, ají panka, chimichurri, chives, rocoto.",
        price: "24,600"
      },
      {
        name: "Smoked Salmon Platter",
        description: "Two-day cured salmon smoked in house, served with crusty bread.",
        price: "29,800"
      },
      {
        name: "Fritto Misto",
        tag: "V",
        description: "Eggplant, zucchini, artichoke & lemon wheels in our signature batter, served with suya ranch.",
        price: "13,400",
        priceAlt: "20,600",
        priceAltLabel: "Vegetable {price} or Seafood {priceAlt}"
      },
      {
        name: "Patatas Bravas",
        tag: "V",
        description: "Our take on the classic dish, fried smashed potato, aioli & fresh chimichurri.",
        price: "17,600"
      },
      {
        name: "Duck Confit Croquettes",
        description: "Panko breaded, slow cooked, shredded duck confit, pomegranate gastrique, dijon aioli.",
        price: "24,600",
        note: "3 pcs"
      },
      {
        name: "Braised Octopus",
        description: "Slow cooked octopus, braised & grilled in chili lime vinaigrette, fennel, orange segments.",
        price: "108,000"
      },
      {
        name: "Mushroom Carpaccio",
        tag: "V",
        description: "Baked portobello & oyster mushrooms, truffle vinaigrette, runny poached egg, served with baguette.",
        price: "34,800"
      },
      {
        name: "Brisket Tacos",
        description: "10-hour braised beef brisket, caramelized onions, pili pili sauce.",
        price: "17,800",
        note: "3 per order"
      },
      {
        name: "Avocado Tacos",
        tag: "V",
        description: "Crispy fried avocado wedges, fresh salsa & mango aioli slaw.",
        price: "13,200",
        note: "3 per order"
      },
      {
        name: "Beef Empanadas",
        description: "Homemade dough, slowcooked short ribs, mozzarella cheese, soy sauce, rocoto.",
        price: "18,800"
      },
      {
        name: "Duck Prosciutto",
        description: "Salt cured french duck breast.",
        price: "34,800"
      },
      {
        name: "Ribeye with Soy Butter Sauce",
        description: "Sliced Australian ribeye served with a soy butter sauce & miso mayo, with a homemade baguette aside.",
        price: "45,800"
      },
      {
        name: "Charred Baby Calamari",
        description: "Baby calamari tossed with garlic & herbs, covered with crispy onion flakes, served with chimichurri sauce.",
        price: "47,200"
      },
      {
        name: "Miso Roasted Eggplant",
        tag: "V · Nuts",
        description: "Miso glazed eggplant, served with herb greens, finished with mixed crushed nuts.",
        price: "20,200"
      },
      {
        name: "Spicy Cauliflower",
        tag: "V",
        description: "Charred cauliflower tossed in Korean marinade, on a bed of squash mash, garnished with togarashi & chives.",
        price: "20,200"
      }
    ]
  },
  {
    name: "Raw Bar",
    items: [
      {
        name: "Avocado Tostada",
        tag: "V",
        description: "Fresh hass avocado, dry seaweed & peruvian dressing on a crispy corn tortilla.",
        price: "13,800",
        note: "4 slices"
      },
      {
        name: "Tuna Tostada",
        description: "Fresh tuna, dry seaweed, avocado, peruvian dressing on crispy corn tortilla.",
        price: "20,800",
        note: "4 slices"
      },
      {
        name: "Oysters",
        description: "Freshly shucked to order fresh french oyster royale.",
        price: "116,000",
        priceAlt: "232,000",
        priceAltLabel: "Half Dozen {price} or Dozen {priceAlt}",
        note: "Upon availability"
      },
      {
        name: "Seabass Crudo",
        description: "Ribboned seabass served with smoked jalapeño sauce, chalaquita, crunchy cancha chulpi corn dust.",
        price: "34,200"
      },
      {
        name: "Ceviche Classico",
        description: "Fresh sea bass, calamari, leche de tigre, peruvian corn & sweet potato.",
        price: "41,400"
      },
      {
        name: "Tuna Ceviche",
        description: "Fresh yellowfin tuna ceviche, brushed with sesame, grissini stick, & chipotle aioli.",
        price: "35,200"
      },
      {
        name: "Salmon Ceviche",
        description: "Fresh salmon, yuzu dressing, baby radish & cucumber.",
        price: "30,600"
      },
      {
        name: "Ceviche Trio",
        description: "A selection of our salmon, seabass & tuna ceviche, perfect to share.",
        price: "93,600"
      }
    ]
  },
  {
    name: "Salads",
    subtitle: "Add smoked chicken breast ₦11,800 or charred cajun rock shrimp ₦11,800",
    items: [
      {
        name: "Kale, Quinoa & Bacon",
        tag: "P",
        description: "Fresh kale & romaine, red quinoa, miso ranch, candied almonds, dates, parmesan & crispy bacon.",
        price: "32,400"
      },
      {
        name: "Prawn",
        tag: "Nuts",
        description: "Grilled prawns & shrimps, chinese cabbage, red cabbage, romaine lettuce, cherry tomatoes & peanuts finished with asian dressing and miso vinaigrette.",
        price: "36,600"
      },
      {
        name: "Spicy Tuna on Royal Greens",
        tag: "Nuts",
        description: "Seared tuna with a spice crust served with royal greens, potato wedges & asian dressing.",
        price: "53,600"
      }
    ]
  },
  {
    name: "Flatbreads",
    subtitle: "Gluten free flatbread available ₦6,800",
    items: [
      {
        name: "Spicy Lamb",
        tag: "Nuts",
        description: "Slow cooked for 7 hours, caramelized onion, roasted bell pepper coulis, green tahini.",
        price: "23,400"
      },
      {
        name: "Blue Cheese, Pear & Bacon",
        description: "Roquefort, baked pear, bacon, walnut crumbs, finished with a honey drizzle.",
        price: "22,400"
      },
      {
        name: "Smoked Salmon",
        description: "Smoked salmon, sliced avocado, poached leeks on cream cheese.",
        price: "28,800"
      },
      {
        name: "3 Cheese Spicy Flatbread",
        tag: "V",
        description: "Mozzarella, parmesan & goat cheese, finished with homemade Mexican chili oil.",
        price: "23,400"
      }
    ]
  }
];

const REVIEWS = [
  {
    name: "Elena M.",
    text: "From the moment I walked in, everything felt flawless. The ambiance, the service, and the flavors were beyond my expectations.",
    rating: 5
  },
  {
    name: "James C.",
    text: "SLoW is more than a restaurant; it's an experience. The cocktails were stunning and the Wagyu Risotto was unforgettable.",
    rating: 5
  },
  {
    name: "Sophia R.",
    text: "Every dish felt like a masterpiece. The attention to detail and warm atmosphere made our night truly special.",
    rating: 5
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-rich-black/90 backdrop-blur-lg py-4 shadow-2xl" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="hidden lg:flex gap-8 items-center">
          <a href="#about" className="nav-link">About</a>
          <a href="#menu" className="nav-link">Menu</a>
        </div>

        <a href="/" className="text-3xl font-display font-bold tracking-widest gold-text-gradient">
          SLoW
        </a>

        <div className="hidden lg:flex gap-8 items-center">
          <a href="#reservations" className="nav-link">Reservations</a>
          <a href="#contact" className="nav-link">Contact</a>
          <button className="px-6 py-2 border border-gold text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-rich-black transition-all duration-300 font-sans cursor-pointer">
            Book Now
          </button>
        </div>

        <button className="lg:hidden text-gold cursor-pointer" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-rich-black border-t border-white/10 p-8 flex flex-col gap-6 lg:hidden"
        >
          <a href="#about" className="nav-link text-center" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#menu" className="nav-link text-center" onClick={() => setIsMobileMenuOpen(false)}>Menu</a>
          <a href="#reservations" className="nav-link text-center" onClick={() => setIsMobileMenuOpen(false)}>Reservations</a>
          <a href="#contact" className="nav-link text-center" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          <button className="w-full py-4 bg-gold text-rich-black font-bold uppercase tracking-widest cursor-pointer">
            Book a Table
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col justify-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-bg-real.jpg" 
          alt="SLoW Bar Interior" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-rich-black/70 via-transparent to-rich-black/30"></div>
      </div>

      {/* Main Hero Content — anchored to bottom */}
      <div className="relative z-10 px-6 md:px-12 lg:px-16 pb-8 md:pb-12">
        {/* Massive Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="hero-headline text-[clamp(3.5rem,11.5vw,13rem)] whitespace-nowrap text-cream leading-[0.85] mb-6 md:mb-8"
        >
          Savor<span className="inline-block w-[0.25em]"></span>Luxury
        </motion.h1>

        {/* Bottom Bar: Description left, CTA right */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
        >
          <p className="text-cream/70 font-body text-sm md:text-base max-w-md leading-relaxed italic">
            An exquisite dining journey where culinary artistry meets world-class cocktails in an atmosphere of timeless elegance
          </p>
          <a 
            href="#reservations" 
            className="group flex items-center gap-3 text-cream/90 font-body text-sm md:text-base underline underline-offset-4 decoration-cream/30 hover:decoration-gold hover:text-gold transition-all duration-300 shrink-0"
          >
            Reserve a Table
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" viewBox="0 0 16 16" fill="none">
              <path d="M1 15L15 1M15 1H5M15 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
            <img 
              src="/bar-interior.jpg" 
              alt="SLoW Bar Atmosphere" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-64 h-64 border border-gold/30 -z-10"></div>
          <div className="absolute -top-8 -left-8 w-64 h-64 bg-gold/5 -z-10"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
            Where Every Flavor is <br />
            <span className="italic gold-text-gradient font-body">Elevated by Elegance</span>
          </h2>
          <div className="space-y-6 text-cream/70 font-body text-lg leading-relaxed">
            <p>
              Our food is handcrafted by our chefs, in a style that is respectful of cultures that cook simply, driven by fire. Our dishes come from a bohemian approach to cuisine that brings the best out of produce and all the depth of flavor it has to offer.
            </p>
            <p>
              We are a tropical brasserie with influences from West Africa, North Africa, Central & Latin America, the Mediterranean, Western Europe and North America.
            </p>
            <p>
              Our menu is based on ancient cooking methods redesigned to meet the modern diners needs. We are heavily influenced by Latin American flavors with an international touch set in a casual, yet luxurious and lush atmosphere.
            </p>
            <p>
              We grow most of our herbs and vegetables in our indoor and outdoor hydroponic farms, allowing us to maintain the quality, freshness and variety of the produce we use in our food and drinks.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-gold font-display text-2xl mb-2">100%</h4>
              <p className="text-xs uppercase tracking-widest text-cream/50 font-sans">Organic Produce</p>
            </div>
            <div>
              <h4 className="text-gold font-display text-2xl mb-2">Fire</h4>
              <p className="text-xs uppercase tracking-widest text-cream/50 font-sans">Driven Cooking</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section className="section-padding bg-rich-black border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-8">The <span className="gold-text-gradient italic">Atmosphere</span></h2>
            <p className="text-cream/70 font-body text-lg leading-relaxed mb-8">
              Our cocktail bar is designed to give a classic, lavish but approachable and friendly experience where you will discover new flavors thanks to our no boundary approach to cocktail creativity but also reminisce on the days that were with our classic cocktail selection.
            </p>
            <p className="text-cream/70 font-body text-lg leading-relaxed mb-12">
              We offer indoor and outdoor seating and several different dining options such as booths, high tables and dining on the bar. Whether it's an intimate dinner or a lively social gathering, SLoW provides the perfect backdrop.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                <p className="text-sm uppercase tracking-widest text-cream/60 font-sans">Indoor & Outdoor Seating</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                <p className="text-sm uppercase tracking-widest text-cream/60 font-sans">Booths & High Tables</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                <p className="text-sm uppercase tracking-widest text-cream/60 font-sans">Experimental Cocktail Bar</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1914&auto=format&fit=crop" alt="Cocktail" className="w-full aspect-[3/4] object-cover rounded-sm" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1550966842-2849a2830a28?q=80&w=2071&auto=format&fit=crop" alt="Dining" className="w-full aspect-square object-cover rounded-sm" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-4 pt-8">
              <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" alt="Interior" className="w-full aspect-square object-cover rounded-sm" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1574096079513-d8259312b785?q=80&w=1974&auto=format&fit=crop" alt="Outdoor" className="w-full aspect-[3/4] object-cover rounded-sm" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Menu Item Card Component ---
const MenuItemCard = ({ item }: { item: MenuItem }) => {
  const formatPrice = () => {
    if (item.priceAltLabel) {
      return item.priceAltLabel
        .replace('{price}', `₦${item.price}`)
        .replace('{priceAlt}', `₦${item.priceAlt}`);
    }
    return `₦${item.price}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group"
    >
      <div className="flex justify-between items-baseline gap-4 mb-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h3 className="font-menu text-lg md:text-xl uppercase font-bold tracking-wide text-cream group-hover:text-gold transition-colors duration-300">
            {item.name}
          </h3>
          {item.tag && (
            <span className="text-[10px] uppercase tracking-wider text-cream/40 font-sans font-medium">
              ({item.tag})
            </span>
          )}
          {item.note && (
            <span className="text-xs uppercase tracking-wider text-gold/70 font-menu font-semibold">
              {item.note}
            </span>
          )}
        </div>
        {!item.priceAltLabel && (
          <span className="text-gold font-menu font-bold text-base shrink-0">
            ₦{item.price}
          </span>
        )}
      </div>
      <p className="text-cream/50 font-body text-sm uppercase tracking-wide leading-relaxed max-w-md">
        {item.description}
      </p>
      {item.priceAltLabel && (
        <p className="text-gold/80 font-menu text-sm mt-1 font-semibold">
          {formatPrice()}
        </p>
      )}
    </motion.div>
  );
};

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="menu" className="section-padding bg-rich-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl mb-4 font-display">The <span className="gold-text-gradient italic">Curated</span> Menu</h2>
          <p className="text-cream/50 uppercase tracking-[0.3em] text-xs font-sans">Exquisite Flavors, Handcrafted Daily</p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {MENU_DATA.map((cat, index) => (
            <button 
              key={cat.name}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-2 text-sm uppercase tracking-widest transition-all duration-300 border-b-2 font-sans cursor-pointer ${activeCategory === index ? "border-gold text-gold" : "border-transparent text-cream/40 hover:text-cream"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Category Section Header */}
        <motion.div
          key={`header-${activeCategory}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h3 className="font-section text-5xl md:text-6xl lg:text-7xl tracking-[0.15em] text-cream/90 uppercase">
            {MENU_DATA[activeCategory].name}
          </h3>
          {MENU_DATA[activeCategory].subtitle && (
            <p className="text-cream/40 font-body text-sm uppercase tracking-wider mt-4">
              {MENU_DATA[activeCategory].subtitle}
            </p>
          )}
          <div className="w-24 h-[1px] bg-gold/40 mx-auto mt-6"></div>
        </motion.div>

        {/* Menu Items Grid */}
        <motion.div
          key={`items-${activeCategory}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="grid md:grid-cols-2 gap-x-16 gap-y-8 max-w-5xl mx-auto"
        >
          {MENU_DATA[activeCategory].items.map((item, i) => (
            <MenuItemCard key={`${item.name}-${i}`} item={item} />
          ))}
        </motion.div>

        <div className="mt-20 text-center">
          <button className="px-12 py-4 border border-gold/30 text-gold uppercase tracking-[0.2em] text-xs font-bold hover:bg-gold hover:text-rich-black transition-all duration-500 font-sans cursor-pointer">
            Download Full Menu (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};

const Reservations = () => {
  return (
    <section id="reservations" className="section-padding bg-charcoal relative">
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
          alt="Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 glass-panel p-8 md:p-16 rounded-sm">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">Secure Your <span className="gold-text-gradient italic">Experience</span></h2>
          <p className="text-cream/60 font-body italic">Walk-ins are welcome, but reservations are highly recommended.</p>
          <p className="text-gold/80 text-xs uppercase tracking-widest mt-2 font-sans">To reserve please call or WhatsApp from 10am.</p>
          <p className="text-cream/40 text-[10px] uppercase tracking-[0.2em] mt-4 font-sans">Group bookings are available with our set menus.</p>
        </div>

        <form className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-bold font-sans">Full Name</label>
            <input type="text" className="w-full bg-white/5 border border-white/10 p-4 focus:border-gold outline-none transition-colors font-body" placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-bold font-sans">Email Address</label>
            <input type="email" className="w-full bg-white/5 border border-white/10 p-4 focus:border-gold outline-none transition-colors font-body" placeholder="john@example.com" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-bold font-sans">Date</label>
            <input type="date" className="w-full bg-white/5 border border-white/10 p-4 focus:border-gold outline-none transition-colors font-body" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-bold font-sans">Guests</label>
            <select className="w-full bg-white/5 border border-white/10 p-4 focus:border-gold outline-none transition-colors appearance-none font-body">
              <option className="bg-charcoal">2 People</option>
              <option className="bg-charcoal">4 People</option>
              <option className="bg-charcoal">6+ People</option>
            </select>
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-bold font-sans">Special Requests</label>
            <textarea className="w-full bg-white/5 border border-white/10 p-4 focus:border-gold outline-none transition-colors h-32 font-body" placeholder="Birthday, anniversary, or dietary requirements..."></textarea>
          </div>
          <button className="md:col-span-2 py-5 bg-gold text-rich-black font-sans font-bold uppercase tracking-[0.3em] hover:bg-gold-light transition-all duration-300 shadow-xl cursor-pointer">
            Confirm Reservation
          </button>
        </form>

        <div className="mt-12 pt-12 border-t border-white/10 text-center grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-cream/40 mb-2 font-sans">Call to Book</p>
            <a href="tel:+2349016666660" className="text-2xl font-display text-gold">+234 901 666 6660</a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-cream/40 mb-2 font-sans">WhatsApp</p>
            <a href="https://wa.me/+2349016666660" className="text-2xl font-display text-gold">Message Us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="section-padding bg-rich-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl mb-4">Guest <span className="gold-text-gradient italic">Stories</span></h2>
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-gold text-gold" />)}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {REVIEWS.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative p-10 border border-white/5 bg-white/[0.02] hover:border-gold/20 transition-all duration-500"
            >
              <Quote className="text-gold/20 absolute top-6 left-6" size={40} />
              <p className="text-cream/80 font-body italic text-lg leading-relaxed mb-8 relative z-10">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-[1px] bg-gold"></div>
                <p className="uppercase tracking-widest text-xs font-bold text-gold font-sans">{review.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SafetyPromise = () => {
  return (
    <section className="section-padding bg-charcoal">
      <div className="max-w-5xl mx-auto border border-white/10 p-8 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 -rotate-45 translate-x-16 -translate-y-16"></div>
        
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Safety <span className="gold-text-gradient italic">Promise</span></h2>
          <p className="text-cream/60 font-body leading-relaxed max-w-2xl mx-auto">
            The restaurant industry has an outstanding track record of protecting our employees and guests. To ensure everyone's safety, we ask that we make the following promises to each other:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h4 className="text-gold uppercase tracking-widest text-xs font-bold font-sans">Our Promise to You</h4>
            <ul className="space-y-4 text-sm text-cream/70 font-body leading-relaxed list-disc pl-4">
              <li>Leader in safe sanitation practices with all team members trained in safe food handling.</li>
              <li>All employees pass a health check prior to each shift.</li>
              <li>Indoor and outdoor seating options comply with social distancing guidelines.</li>
              <li>Hand sanitizer or hand washing stations available to all guests and employees.</li>
              <li>Regular cleaning and sanitization of common areas, surfaces, and dining areas after every use.</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-gold uppercase tracking-widest text-xs font-bold font-sans">Your Promise to Us</h4>
            <ul className="space-y-4 text-sm text-cream/70 font-body leading-relaxed list-disc pl-4">
              <li>If you have been exposed to COVID-19 or have symptoms, please use our contactless takeout option.</li>
              <li>Agree to follow social distancing and sanitary guidelines put in place.</li>
              <li>Allow us to check your temperature at the entrance point.</li>
              <li>If you have any questions, please ask for a manager who will be happy to assist you.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-rich-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="lg:col-span-1">
          <h2 className="text-4xl font-display font-bold gold-text-gradient mb-8">SLoW</h2>
          <p className="text-cream/50 font-body leading-relaxed mb-8">
            A tropical brasserie where ancient cooking methods meet modern luxury. Experience the depth of flavor driven by fire.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-cream/40 hover:text-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-cream/40 hover:text-gold transition-colors"><Facebook size={20} /></a>
          </div>
          <p className="mt-8 text-[10px] uppercase tracking-widest text-cream/30 italic">
            Strict no smoking policy except in designated outdoor areas.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold font-bold mb-8 font-sans">Location</h4>
          <div className="space-y-4 text-cream/60 font-body">
            <div className="flex gap-3">
              <MapPin size={18} className="text-gold shrink-0" />
              <p>SLoW At Temple Muse<br />2 Musa Yar'Adua St,<br />Victoria Island, Lagos</p>
            </div>
            <div className="flex gap-3">
              <Phone size={18} className="text-gold shrink-0" />
              <p>+234 901 666 6660</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold font-bold mb-8 font-sans">Hours</h4>
          <div className="space-y-3 text-cream/60 font-body text-sm">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Mon - Fri</span>
              <span>8:00 AM - 12:00 AM</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Sat - Sun</span>
              <span>10:00 AM - 12:00 AM</span>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-cream/30 mt-4 italic font-sans">
              * Bar seating reserved for ages 21+
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold font-bold mb-8 font-sans">Newsletter</h4>
          <p className="text-cream/50 text-sm mb-6 font-body">Join our inner circle for exclusive events and seasonal menu previews.</p>
          <div className="flex">
            <input type="email" className="bg-white/5 border border-white/10 p-3 text-sm outline-none focus:border-gold w-full font-body" placeholder="Email Address" />
            <button className="bg-gold text-rich-black p-3 hover:bg-gold-light transition-colors cursor-pointer">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-cream/30">
        <p>© 2021 N I I U N I A. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function Redesign() {
  return (
    <div className="selection:bg-gold selection:text-rich-black">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <MenuSection />
      <Reservations />
      <Testimonials />
      <SafetyPromise />
      <Footer />
    </div>
  );
}
