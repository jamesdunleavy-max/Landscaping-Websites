/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Leaf, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  Menu, 
  X,
  Instagram,
  Facebook,
  Twitter,
  Trees,
  Flower2,
  Fence
} from "lucide-react";
import { useState, useEffect } from "react";

const SERVICES = [
  {
    title: "Garden Design",
    price: "Bespoke Quotes",
    description: "Meticulous design services to ensure a practical and beautiful use of your outdoor space.",
    icon: <Trees className="w-8 h-8 text-accent" />
  },
  {
    title: "Luxury Landscaping",
    price: "From £2,500",
    description: "Expert installation of turf, artificial grass, and precise soft landscaping features.",
    icon: <Leaf className="w-8 h-8 text-accent" />
  },
  {
    title: "Patios & Paving",
    price: "From £1,200",
    description: "Transformative pathways and patios, including luxurious Victorian tiling and block paving.",
    icon: <Flower2 className="w-8 h-8 text-accent" />
  }
];

const TESTIMONIALS = [
  {
    name: "James Wilson",
    location: "Greenwich",
    text: "Terra Firma transformed our overgrown garden into a stunning modern retreat. Their attention to detail in the paving is unmatched.",
    rating: 5
  },
  {
    name: "Sophie Clarke",
    location: "Richmond",
    text: "Professional, creative, and hardworking. They managed the entire project from design to planting flawlessly.",
    rating: 5
  },
  {
    name: "David Miller",
    location: "Hampstead",
    text: "The best landscapers in London. Our new patio and lawn have completely changed how we use our outdoor space.",
    rating: 5
  }
];

const NEIGHBORHOODS = [
  "Greenwich", "Richmond", "Hampstead", "Chelsea", "Kensington", "Wimbledon", "Fulham", "Islington"
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Sticky Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-header py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-accent p-2 rounded-lg">
              <Trees className="text-white w-6 h-6" />
            </div>
            <span className={`text-2xl font-serif font-bold ${isScrolled ? 'text-primary' : 'text-white'}`}>
              Terra Firma
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {["Services", "About", "Testimonials", "Areas"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`font-medium transition-colors hover:text-accent ${isScrolled ? 'text-primary' : 'text-white'}`}
              >
                {item}
              </a>
            ))}
            <a href="tel:+442087697321" className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-full font-bold hover:scale-105 transition-transform">
              <Phone size={18} />
              020 8769 7321
            </a>
          </nav>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} className={isScrolled ? 'text-primary' : 'text-white'} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 bg-primary z-40 flex flex-col items-center justify-center gap-8 text-white"
        >
          {["Services", "About", "Testimonials", "Areas"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-2xl font-serif"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a href="tel:+442087697321" className="flex items-center gap-2 bg-accent px-8 py-4 rounded-full font-bold">
            <Phone size={24} />
            Call Now
          </a>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/garden-hero/1920/1080" 
            alt="Lush green garden" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/20 to-primary/60" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white mb-6 border border-white/30">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-accent text-accent" />)}
              </div>
              <span className="text-sm font-bold">4.9/5 Rating from 800+ Clients</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl text-white mb-8 leading-tight">
              Transforming your garden <br />
              <span className="italic">before your eyes</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
              London's premier luxury landscaping company. Established in 1985, we bring decades of expertise to your outdoor retreat.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary flex items-center justify-center gap-2">
                Get Your Free Quote <ArrowRight size={20} />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-lg font-bold hover:bg-white/20 transition-all">
                Our Process
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="bg-soft py-10 border-y border-primary/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2 font-bold text-lg"><ShieldCheck /> Licensed & Insured</div>
          <div className="flex items-center gap-2 font-bold text-lg"><CheckCircle2 /> APL Member</div>
          <div className="flex items-center gap-2 font-bold text-lg"><Clock /> Year-Round Care</div>
          <div className="flex items-center gap-2 font-bold text-lg"><Star /> Which? Trusted Trader</div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Our Landscaping Services</h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              From thoughtful garden design to precise timberwork and maintenance, our team has the skillset to turn any vision into reality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-soft border border-primary/5 hover:shadow-xl transition-all"
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-2xl mb-2">{service.title}</h3>
                <div className="text-accent font-bold text-xl mb-4">{service.price}</div>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-accent" /> Expert Designers</li>
                  <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-accent" /> Sustainable Materials</li>
                  <li className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 size={16} className="text-accent" /> Full Project Management</li>
                </ul>
                <button className="w-full py-3 border-2 border-primary rounded-lg font-bold hover:bg-primary hover:text-white transition-all">
                  Request Survey
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section-padding bg-soft">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">See What Our Customers Say</h2>
            <div className="w-24 h-1 bg-accent mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-primary/5">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} className="fill-accent text-accent" />)}
                </div>
                <p className="text-gray-600 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center font-bold text-accent">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-sm text-gray-400">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="btn-outline">View More Testimonials</button>
          </div>
        </div>
      </section>

      {/* Areas Served */}
      <section id="areas" className="section-padding bg-primary text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl mb-6">Where We Work</h2>
            <p className="text-white/70 mb-8 text-lg">
              We provide dedicated landscaping and garden design across London's most prestigious neighborhoods. Our local teams understand the specific soil conditions and aesthetic requirements of your area.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {NEIGHBORHOODS.map((area) => (
                <div key={area} className="flex items-center gap-2 text-white/90">
                  <MapPin size={18} className="text-accent" />
                  {area}
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-square">
            <img 
              src="https://picsum.photos/seed/london-garden/800/800" 
              alt="London garden design" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-accent/10" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-accent text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl mb-6">Ready for a Garden Transformation?</h2>
          <p className="text-xl mb-10 text-white/90">
            Book your free survey today and let our experts handle the hard work while you enjoy your new outdoor retreat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-white px-10 py-5 rounded-lg font-bold text-xl hover:scale-105 transition-transform shadow-2xl">
              Book Your Free Survey
            </button>
            <a href="tel:+442087697321" className="bg-white text-primary px-10 py-5 rounded-lg font-bold text-xl hover:bg-soft transition-colors">
              Call 020 8769 7321
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white/60 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-accent p-2 rounded-lg">
                  <Trees className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-serif font-bold text-white">
                  Terra Firma
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-6">
                Established in 1985, our team is dedicated to providing thoughtful garden designs and transforming your space. Our skillset is versatile – we provide anything from garden maintenance to the construction of a beautiful garden room.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-accent transition-colors"><Facebook size={20} /></a>
                <a href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
                <a href="#" className="hover:text-accent transition-colors"><Twitter size={20} /></a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Contact Information</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-accent shrink-0" />
                  <a href="tel:+442087697321" className="hover:text-white transition-colors">020 8769 7321</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={18} className="text-accent shrink-0" />
                  <a href="mailto:info@terrafirmalandscapes.co.uk" className="hover:text-white transition-colors">info@terrafirmalandscapes.co.uk</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-accent shrink-0" />
                  <span>
                    Intrepidus House<br />
                    11A Worsley Bridge Road<br />
                    London, SE26 5BE
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Opening Hours</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between"><span>Monday – Friday:</span> <span className="text-white">08:00 – 17:00</span></li>
                <li className="flex justify-between"><span>Saturday & Sunday:</span> <span className="text-white">Closed</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Garden Design</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Landscaping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-xs">
            © {new Date().getFullYear()} Terra Firma Landscapes London. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden z-50">
        <a href="tel:+442087697321" className="bg-accent text-white p-4 rounded-full shadow-2xl flex items-center gap-2 font-bold">
          <Phone />
          Book Survey
        </a>
      </div>
    </div>
  );
}
