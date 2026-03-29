/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  MapPin, 
  Clock, 
  Phone, 
  Star, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter,
  UtensilsCrossed,
  CalendarDays,
  ShoppingBag,
  Menu as MenuIcon,
  X
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-brand-dark/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-4xl font-display tracking-wider text-brand-accent">PUNJAB STREET</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="hover:text-brand-gold transition-colors font-medium">Home</a>
              <a href="#about" className="hover:text-brand-gold transition-colors font-medium">About</a>
              <a href="#menu" className="hover:text-brand-gold transition-colors font-medium">Menu</a>
              <a href="#contact" className="hover:text-brand-gold transition-colors font-medium">Contact</a>
              <button className="bg-brand-accent text-white px-6 py-2 rounded-full hover:bg-brand-dark transition-all shadow-lg">
                Book Table
              </button>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-brand-dark/5 px-4 pt-2 pb-6 space-y-4"
        >
          <a href="#home" className="block px-3 py-2 text-base font-medium hover:bg-brand-warm rounded-md">Home</a>
          <a href="#about" className="block px-3 py-2 text-base font-medium hover:bg-brand-warm rounded-md">About</a>
          <a href="#menu" className="block px-3 py-2 text-base font-medium hover:bg-brand-warm rounded-md">Menu</a>
          <a href="#contact" className="block px-3 py-2 text-base font-medium hover:bg-brand-warm rounded-md">Contact</a>
          <button className="w-full bg-brand-accent text-white px-6 py-3 rounded-full font-medium">
            Book Table
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=2000" 
          alt="Delicious North Indian Food" 
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 mb-6 border border-white/30 rounded-full text-white text-sm uppercase tracking-widest backdrop-blur-sm">
            Authentic North Indian Cuisine
          </span>
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 leading-tight">
            The Soul of <br /> <span className="italic text-brand-gold">Punjab</span> on Your Plate
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-brand-gold text-brand-dark px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform">
              <ShoppingBag size={20} /> Order Online
            </button>
            <button className="w-full sm:w-auto border-2 border-white text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-brand-dark transition-all">
              <CalendarDays size={20} /> Reserve Table
            </button>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white opacity-50">
        <div className="w-px h-12 bg-white mx-auto mb-2"></div>
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Clock className="text-brand-gold" />, title: "Open 24/7", desc: "Craving late-night parathas? We're always here for you." },
    { icon: <Star className="text-brand-gold" />, title: "4.4 Rating", desc: "Loved by over 600+ happy customers in Mohali." },
    { icon: <UtensilsCrossed className="text-brand-gold" />, title: "Authentic Taste", desc: "Traditional recipes passed down through generations." },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center p-8 rounded-3xl bg-brand-warm/50 hover:shadow-xl transition-shadow"
            >
              <div className="inline-flex p-4 bg-white rounded-2xl shadow-sm mb-6">
                {f.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4">{f.title}</h3>
              <p className="text-brand-dark/60 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MenuPreview = () => {
  const items = [
    { name: "Butter Chicken", price: "₹450", desc: "Tender chicken in a rich, creamy tomato gravy.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800" },
    { name: "Dal Makhani", price: "₹320", desc: "Slow-cooked black lentils with cream and butter.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800" },
    { name: "Amritsari Kulcha", price: "₹180", desc: "Crispy, flaky bread stuffed with spiced potatoes.", img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=800" },
    { name: "Paneer Tikka", price: "₹380", desc: "Grilled cottage cheese marinated in yogurt and spices.", img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <section id="menu" className="py-24 bg-brand-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-medium tracking-widest uppercase text-sm">Our Signature Dishes</span>
          <h2 className="text-4xl md:text-6xl font-serif mt-4">From our Tandoor to your Table</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm group"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-serif font-bold">{item.name}</h4>
                  <span className="text-brand-accent font-bold">{item.price}</span>
                </div>
                <p className="text-sm text-brand-dark/60 mb-6">{item.desc}</p>
                <button className="text-brand-accent font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Add to Order <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-16">
          <button className="border-b-2 border-brand-accent text-brand-accent font-bold pb-1 hover:text-brand-dark hover:border-brand-dark transition-all">
            View Full Menu on Zomato
          </button>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark text-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 md:p-20">
            <h2 className="text-4xl md:text-6xl font-serif mb-12">Visit Us Today</h2>
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-brand-gold" />
                </div>
                <div>
                  <h5 className="font-bold mb-2">Location</h5>
                  <p className="text-white/60 leading-relaxed">
                    Hindustan Petroleum Corporation Limited, VILLAGE- DAUN, SECTOR- 118, MOHALI, Punjab 160055
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Clock className="text-brand-gold" />
                </div>
                <div>
                  <h5 className="font-bold mb-2">Hours</h5>
                  <p className="text-white/60">Open 24 Hours, 7 Days a Week</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-brand-gold" />
                </div>
                <div>
                  <h5 className="font-bold mb-2">Call Us</h5>
                  <p className="text-white/60">076010 00039</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 h-[400px] lg:h-auto grayscale hover:grayscale-0 transition-all duration-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.2223456789!2d76.68!3d30.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQzJzEyLjAiTiA3NsKwNDAnNDguMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Punjab Street Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-warm py-20 border-t border-brand-dark/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <span className="text-5xl font-display tracking-wider text-brand-accent">PUNJAB STREET</span>
            <p className="mt-4 text-brand-dark/50 max-w-xs">
              Bringing the authentic taste of Punjab to the heart of Mohali.
            </p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all shadow-sm">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all shadow-sm">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all shadow-sm">
              <Twitter size={20} />
            </a>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-brand-dark/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-dark/40">
          <p>© 2026 Punjab Street. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-dark">Privacy Policy</a>
            <a href="#" className="hover:text-brand-dark">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-gold/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <section id="about" className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="lg:w-1/2 relative">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000" 
                    alt="Restaurant Interior" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-gold rounded-full -z-10 blur-3xl opacity-20"></div>
                <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-accent rounded-full -z-10 blur-3xl opacity-10"></div>
              </div>
              <div className="lg:w-1/2">
                <span className="text-brand-accent font-medium tracking-widest uppercase text-sm">Our Story</span>
                <h2 className="text-4xl md:text-6xl font-serif mt-4 mb-8">A Culinary Journey Through Punjab</h2>
                <p className="text-lg text-brand-dark/70 leading-relaxed mb-8">
                  At Punjab Street, we believe that food is more than just sustenance—it's a celebration of culture, history, and family. Our chefs use traditional spices and time-honored techniques to bring you the most authentic North Indian experience in Mohali.
                </p>
                <p className="text-lg text-brand-dark/70 leading-relaxed mb-12">
                  Whether you're here for a quick bite or a family feast, our doors are open 24/7 to serve you with the warmth and hospitality that Punjab is famous for.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-4xl font-serif text-brand-accent mb-2">10+</h4>
                    <p className="text-sm text-brand-dark/50 uppercase tracking-widest">Years of Tradition</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-serif text-brand-accent mb-2">50+</h4>
                    <p className="text-sm text-brand-dark/50 uppercase tracking-widest">Signature Dishes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <MenuPreview />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
