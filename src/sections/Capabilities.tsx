import { motion } from 'framer-motion';
import { capabilityAreas } from '../data';

export default function Capabilities() {
  return (
    <section id="capabilities" className="section-shell bg-section-fade">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-2xl mb-14"
        >
          <p className="section-label mb-3">Skills</p>
          <h2 className="text-4xl md:text-5xl text-ink mb-4">Capabilities</h2>
          <p className="text-lg text-muted">
            Full-stack product engineering first — cloud delivery and AI when they create real user value.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {capabilityAreas.map((area, idx) => (
            <motion.article
              key={area.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
              className="panel p-7 md:p-8 group hover:border-teal/40 transition-colors"
            >
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="text-2xl text-ink">{area.title}</h3>
                <span className="text-xs font-semibold tracking-widest text-teal">0{idx + 1}</span>
              </div>
              <ul className="space-y-3">
                {area.skills.map((skill) => (
                  <li key={skill} className="flex gap-3 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
