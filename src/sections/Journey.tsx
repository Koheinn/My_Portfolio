import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  GraduationCap,
  Code,
  Cloud,
  Brain,
  Layout,
  BookOpen,
  Box,
  LineChart,
} from 'lucide-react';
import { journeyItems } from '../data';
import type { JourneyItem } from '../data';

const iconMap: Record<JourneyItem['icon'], ReactNode> = {
  graduation: <GraduationCap className="w-4 h-4" />,
  code: <Code className="w-4 h-4" />,
  cloud: <Cloud className="w-4 h-4" />,
  brain: <Brain className="w-4 h-4" />,
  layout: <Layout className="w-4 h-4" />,
  book: <BookOpen className="w-4 h-4" />,
  container: <Box className="w-4 h-4" />,
  chart: <LineChart className="w-4 h-4" />,
};

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 0.9], ['0%', '100%']);

  return (
    <section id="journey" ref={containerRef} className="section-shell border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-2xl mb-14"
        >
          <p className="section-label mb-3">Path</p>
          <h2 className="text-4xl md:text-5xl text-ink mb-4">Journey</h2>
          <p className="text-lg text-muted">
            From foundational computing to full-stack software engineering — with certifications that sharpen delivery.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-[15px] top-0 bottom-0 w-px bg-line" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[15px] top-0 w-px bg-teal origin-top"
          />

          <div className="space-y-8">
            {journeyItems.map((item, idx) => (
              <motion.div
                key={`${item.title}-${item.institution}`}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.2) }}
                className="relative pl-12"
              >
                <div className="absolute left-0 top-5 h-8 w-8 rounded-full bg-paper border border-line flex items-center justify-center text-teal">
                  {iconMap[item.icon]}
                </div>
                <article className="panel p-5 md:p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                      {item.year}
                    </span>
                    <span className="text-xs text-muted">· {item.type}</span>
                  </div>
                  <h3 className="text-xl text-ink mb-1">{item.title}</h3>
                  <p className="text-sm font-medium text-teal mb-2">{item.institution}</p>
                  <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
