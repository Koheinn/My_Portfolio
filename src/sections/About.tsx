import { motion } from 'framer-motion';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { profile, radarSkills } from '../data';

export default function About() {
  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{ value: number; payload: { subject: string } }>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-paper border border-line px-3 py-2 shadow-soft">
          <p className="text-sm font-medium text-ink">{payload[0].payload.subject}</p>
          <p className="text-teal font-semibold">{payload[0].value}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="about" className="section-shell border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="section-label mb-3">About</p>
          <h2 className="text-4xl md:text-5xl text-ink mb-8">Built for product engineering</h2>
          <div className="space-y-4 text-lg text-muted leading-relaxed">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-2 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            className="panel p-6 md:p-8 min-h-[360px]"
          >
            <h3 className="text-xl text-ink mb-4">Technical focus</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[...radarSkills]}>
                  <PolarGrid stroke="#D8DCE3" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: '#5C6575', fontSize: 12, fontWeight: 500 }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Radar
                    name="Proficiency"
                    dataKey="score"
                    stroke="#0F766E"
                    strokeWidth={2}
                    fill="#14B8A6"
                    fillOpacity={0.25}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {profile.competencies.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="panel p-6 border-l-4 border-l-teal"
              >
                <h3 className="text-xl text-ink mb-2">{item.title}</h3>
                <p className="text-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
