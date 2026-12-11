import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
const { Menu, X, Phone, Megaphone } = LucideIcons as any;
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: 'About', href: '#why-us' },
  { name: 'Courses', href: '#courses' },
  { name: 'Results', href: '#results' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <a
        href="#contact"
        className="flex items-center justify-center gap-2.5 bg-yellow-400 text-black px-4 py-2.5 sm:py-3 text-sm sm:text-base font-bold tracking-wide hover:bg-yellow-300 transition-colors"
      >
        <Megaphone size={18} className="shrink-0 text-black" />
        <span>Admissions Now Open</span>
      </a>
      <nav
        className={cn(
          'transition-all duration-500',
          scrolled ? 'glass-navbar py-3' : 'bg-transparent py-5'
        )}
      >
      <div className="container mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center group">
            <img 
              src="/assets/logotype.svg" 
              alt="Akshay Classes" 
              className="h-10 md:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-primary-500 transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-primary-500 text-white px-7 py-3 rounded-full text-sm font-bold hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20 hover:-translate-y-0.5 active:scale-95"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-900 glass-card rounded-xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-gray-600"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href="tel:+917733081208"
                  className="flex items-center justify-center gap-2 bg-gray-100 text-gray-900 py-3 px-6 rounded-full font-bold"
                >
                  <Phone size={18} /> Call Now
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 bg-primary-500 text-white py-3 px-6 rounded-full font-bold shadow-lg shadow-primary-500/20"
                >
                  Book Free Trial
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </nav>
    </header>
  );
}
