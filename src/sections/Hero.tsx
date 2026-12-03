import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { profile } from '../data';

export default function Hero({ scrollY }: { scrollY: number }) {
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0, 0.25], ['0%', '12%']);
  const fade = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-page-glow">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,rgba(15,118,110,0.06)_100%)]" />

      <div className="relative mx-auto max-w-6xl px-6 pt-28 pb-16 md:pt-32 md:pb-20 min-h-screen flex flex-col justify-center">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <motion.div
            style={{ opacity: fade }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-4xl sm:text-5xl md:text-6xl text-ink mb-4">
              {profile.name}
            </p>
            <p className="section-label mb-6">
              {profile.title} · {profile.location}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-ink max-w-xl mb-6">
              Software that feels{' '}
              <em className="text-teal not-italic">clear</em>, fast, and ready to ship.
            </h1>
            <p className="text-lg text-muted max-w-lg leading-relaxed mb-10">
              {profile.tagline}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#repositories"
                className="inline-flex justify-center px-7 py-3.5 bg-ink text-paper font-semibold hover:bg-teal transition-colors"
              >
                View repositories
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex justify-center px-7 py-3.5 border border-ink/20 text-ink font-semibold hover:border-teal hover:text-teal transition-colors bg-paper/60"
              >
                Contact
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            style={{ y: imageY, opacity: fade }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-gradient-to-br from-teal-soft/25 via-transparent to-night/10 blur-2xl" />
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:ml-auto overflow-hidden border border-line shadow-soft bg-mist">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-paper">
                <p className="font-display text-2xl">Full-stack craft</p>
                <p className="text-sm text-paper/80">React · Node · TypeScript</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-muted"
          style={{ opacity: Math.max(0, 1 - scrollY / 260) }}
        >
          <span className="text-[11px] tracking-[0.28em] uppercase mb-2">Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
