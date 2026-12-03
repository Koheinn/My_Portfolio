import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profile } from '../data';

export default function Navbar({ scrollY }: { scrollY: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#capabilities' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Repos', href: '#repositories' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  const isScrolled = scrollY > 24;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-teal origin-left"
        style={{ scaleX }}
      />

      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? 'py-3 bg-background/85 backdrop-blur-xl border-b border-line/70' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
          <a href="#home" className="font-display text-2xl text-ink z-50">
            {profile.brand}
            <span className="text-teal">{profile.brandSuffix}</span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-muted hover:text-ink transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-3 px-4 py-2 text-sm font-semibold bg-ink text-paper hover:bg-teal transition-colors"
            >
              Hire me
            </a>
          </div>

          <button
            className="lg:hidden z-50 p-2 text-ink"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center gap-6"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-3xl text-ink hover:text-teal transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
