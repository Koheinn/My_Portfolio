import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2, Phone, MapPin } from 'lucide-react';
import { profile } from '../data';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) throw new Error('Failed to send message');

      setFormState('success');
      setTimeout(() => {
        setFormState('idle');
        (e.target as HTMLFormElement).reset();
      }, 5000);
    } catch (error) {
      console.error(error);
      setFormState('idle');
      alert('Failed to send message. Please try again or email me directly.');
    }
  };

  return (
    <section id="contact" className="section-shell bg-night text-paper">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-soft mb-3">
              Contact
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-5">
              Let's build something solid.
            </h2>
            <p className="text-lg text-white/65 mb-10 max-w-md leading-relaxed">
              Open to software engineering roles and collaborations. Reach out for full-stack product work or a conversation.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-white/85 hover:text-teal-soft transition-colors"
              >
                <Mail className="w-5 h-5" />
                {profile.email}
              </a>
              <a
                href={profile.phoneHref}
                className="flex items-center gap-3 text-white/85 hover:text-teal-soft transition-colors"
              >
                <Phone className="w-5 h-5" />
                {profile.phone}
              </a>
              <div className="flex items-center gap-3 text-white/85">
                <MapPin className="w-5 h-5" />
                {profile.location}
              </div>
              <div className="flex gap-3 pt-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 hover:border-teal-soft hover:text-teal-soft transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 hover:border-teal-soft hover:text-teal-soft transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="relative bg-white/5 border border-white/10 p-7 md:p-8 flex flex-col gap-5 overflow-hidden"
          >
            <AnimatePresence>
              {formState === 'success' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-night/95 z-20 flex flex-col items-center justify-center text-center p-8"
                >
                  <CheckCircle2 className="w-12 h-12 text-teal-soft mb-3" />
                  <h3 className="font-display text-2xl mb-2">Message sent</h3>
                  <p className="text-white/65">Thanks — I'll get back to you soon.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm text-white/70">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full bg-white/5 border border-white/15 px-4 py-3 text-paper focus:outline-none focus:border-teal-soft transition-colors"
                placeholder="Your name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm text-white/70">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full bg-white/5 border border-white/15 px-4 py-3 text-paper focus:outline-none focus:border-teal-soft transition-colors"
                placeholder="you@company.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-white/70">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="w-full bg-white/5 border border-white/15 px-4 py-3 text-paper focus:outline-none focus:border-teal-soft transition-colors resize-none"
                placeholder="Tell me about the role or project..."
              />
            </div>

            <button
              type="submit"
              disabled={formState !== 'idle'}
              className="mt-1 w-full py-3.5 bg-paper text-ink font-semibold hover:bg-teal-soft hover:text-night transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {formState === 'submitting' ? (
                <div className="w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
