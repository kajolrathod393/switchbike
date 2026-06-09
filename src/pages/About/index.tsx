import { motion } from 'framer-motion';
import { team } from '@/data/team';
import { faqs } from '@/data/faqs';
import { useState } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useCountUp } from '@/hooks/useCountUp';
import Reveal from '@/components/atoms/Reveal';

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [ref, visible] = useIntersectionObserver();
  const count = useCountUp(visible ? value : 0, 1800);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05 }}
      className="text-center group cursor-default"
    >
      <div className="text-4xl font-black text-primary group-hover:drop-shadow-[0_0_16px_rgba(0,200,83,0.6)] transition-all duration-300 tabular-nums">
        {count}{suffix}
      </div>
      <div className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">{label}</div>
    </motion.div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-neutral-200 dark:border-neutral-700 last:border-0">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5 text-left gap-4 focus:outline-none">
        <span className="font-semibold text-neutral-900 dark:text-white">{question}</span>
        <span className={`text-primary text-xl transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      <motion.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }} className="overflow-hidden">
        <p className="pb-5 text-neutral-500 dark:text-neutral-400 leading-relaxed text-sm">{answer}</p>
      </motion.div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-20 bg-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.18, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary rounded-full blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#00C853 1px, transparent 1px), linear-gradient(90deg, #00C853 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">Our Story</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 32, skewY: 3 }} animate={{ opacity: 1, y: 0, skewY: 0 }} transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Born from a Vision.<br />Built for the Road.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-neutral-300 text-lg leading-relaxed max-w-2xl mx-auto">
            SwitchBike was founded in 2021 by a group of engineers and designers who believed that premium electric mobility shouldn't be a luxury — it should be accessible, intelligent, and joyful for everyone.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal direction="left">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Mission</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-900 dark:text-white mb-6 leading-tight">
                Decarbonize Urban Mobility. One Ride at a Time.
              </h2>
              <p className="text-neutral-500 dark:text-neutral-400 mb-4 leading-relaxed">
                We build premium electric bikes that combine advanced engineering with intuitive technology. Our bikes aren't just transport — they're a statement that sustainable mobility can be exciting.
              </p>
              <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                With every SwitchBike on the road, we're displacing internal combustion engines, reducing noise pollution, and giving cities back to the people who live in them.
              </p>
            </Reveal>
            <Reveal direction="right">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=700&q=80"
                alt="Our mission" className="rounded-2xl w-full object-cover h-80 lg:h-96" />
              <div className="absolute -bottom-4 -right-4 hidden sm:flex card p-4 items-center gap-3">
                <div className="text-3xl">🌱</div>
                <div>
                  <div className="font-bold text-sm text-neutral-900 dark:text-white">100% Carbon Neutral</div>
                  <div className="text-xs text-neutral-400">Manufacturing & Operations</div>
                </div>
              </div>
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem value={2021} suffix="" label="Founded" />
            <StatItem value={10000} suffix="+" label="Bikes on the Road" />
            <StatItem value={30} suffix="+" label="Cities Served" />
            <StatItem value={150} suffix="+" label="Team Members" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">The People</p>
            <h2 className="text-4xl font-black text-neutral-900 dark:text-white">Leadership Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(0,200,83,0.15)' }}
                className="card p-6 text-center group cursor-default">
                <img src={member.avatar} alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-neutral-100 dark:border-neutral-700 group-hover:border-primary transition-colors" />
                <h3 className="font-bold text-neutral-900 dark:text-white mb-0.5">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{member.bio}</p>
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-4 text-xs text-neutral-400 hover:text-primary transition-colors">
                    LinkedIn →
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">What We Stand For</p>
            <h2 className="text-4xl font-black text-white">Our Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🔬', title: 'Engineering First', desc: 'We hire engineers who obsess over details invisible to the user — because excellence shows in the ride.' },
              { icon: '🌍', title: 'Sustainability', desc: 'From manufacturing to packaging to end-of-life battery recycling — every decision considers the planet.' },
              { icon: '🤝', title: 'Community', desc: 'We build bikes, but we nurture a movement. 10,000+ riders share routes, tips, and passion daily.' },
              { icon: '💡', title: 'Innovation', desc: '25% of revenue goes to R&D. We are not chasing the market — we are defining it.' },
              { icon: '🏆', title: 'Premium Without Pretense', desc: 'World-class quality at fair prices. Excellence should never feel exclusive.' },
              { icon: '🛡️', title: 'Trust', desc: 'We back every bike with the industry\'s best warranty. We mean it when we say we\'ve got your back.' },
            ].map((v, i) => (
              <motion.div key={v.title}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }} viewport={{ once: true }}
                className="glass-dark p-6 rounded-2xl border border-white/10">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-white mb-2">{v.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-neutral-50 dark:bg-neutral-800/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">FAQ</p>
            <h2 className="text-4xl font-black text-neutral-900 dark:text-white">Frequently Asked Questions</h2>
          </div>
          <div className="card p-6 lg:p-8">
            {faqs.map(faq => <FAQItem key={faq.id} question={faq.question} answer={faq.answer} />)}
          </div>
        </div>
      </section>
    </>
  );
}
