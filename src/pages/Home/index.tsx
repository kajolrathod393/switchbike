import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useCountUp } from '@/hooks/useCountUp';
import { bikes } from '@/data/bikes';
import { reviews } from '@/data/reviews';
import { faqs } from '@/data/faqs';
import BikeCard from '@/components/molecules/BikeCard';
import StarRating from '@/components/atoms/StarRating';
import Reveal from '@/components/atoms/Reveal';
import FloatingParticles from '@/components/atoms/FloatingParticles';
import { useAppDispatch } from '@/store/hooks';
import { openBookingModal } from '@/store/slices/uiSlice';

// ----- Animated stat -----
function StatItem({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const [ref, visible] = useIntersectionObserver();
  const count = useCountUp(visible ? value : 0, 2000);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="text-center group"
    >
      <div className="text-4xl lg:text-5xl font-black text-white mb-2 tabular-nums group-hover:text-primary transition-colors duration-300">
        {count}{suffix}
      </div>
      <div className="text-neutral-400 text-sm font-medium tracking-wide">{label}</div>
    </motion.div>
  );
}

// ----- FAQ item -----
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-neutral-200 dark:border-neutral-700 last:border-0">
      <motion.button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 focus:outline-none group"
        whileTap={{ scale: 0.99 }}
      >
        <span className="font-semibold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">{question}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-primary text-xl flex-shrink-0 w-6 h-6 flex items-center justify-center"
        >+</motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-neutral-500 dark:text-neutral-400 leading-relaxed text-sm">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Up to 150km Range',
    desc: 'Go further on a single charge with our dual-battery technology.',
    gradient: 'from-yellow-500/20 to-orange-500/20',
    color: 'text-yellow-500',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M10.54 16.1a6 6 0 0 1 2.92 0" /><line x1="12" y1="20" x2="12.01" y2="20" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    title: 'Always Connected',
    desc: 'Real-time GPS, OTA updates, and full app control from your phone.',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    color: 'text-blue-400',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: 'Built to Last',
    desc: '3-year frame warranty and IP67 weatherproofing as standard.',
    gradient: 'from-primary/20 to-emerald-500/20',
    color: 'text-primary',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
        <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
        <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
        <line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" />
        <line x1="17" y1="16" x2="23" y2="16" />
      </svg>
    ),
    title: 'Smart Modes',
    desc: 'Eco to Turbo — dial in the exact ride experience you want.',
    gradient: 'from-purple-500/20 to-violet-500/20',
    color: 'text-purple-400',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: '50+ Charge Points',
    desc: 'Nationwide fast-charging network, always growing.',
    gradient: 'from-rose-500/20 to-pink-500/20',
    color: 'text-rose-400',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" strokeLinecap="round" />
        <path d="M9 7h6M9 11h4" />
      </svg>
    ),
    title: 'SwitchBike App',
    desc: 'Analytics, navigation, theft alerts, and service bookings.',
    gradient: 'from-indigo-500/20 to-blue-500/20',
    color: 'text-indigo-400',
  },
];

export default function HomePage() {
  const dispatch = useAppDispatch();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const featuredBikes = bikes.filter(b => b.badge).slice(0, 3);
  const featuredReviews = reviews.slice(0, 3);
  const featuredFaqs = faqs.slice(0, 6);

  return (
    <>
      {/* ===== HERO ===== */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-neutral-900">
        {/* Parallax background */}
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
            alt="SwitchBike Hero"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/95 via-neutral-900/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
        </motion.div>

        {/* Floating particles */}
        <FloatingParticles count={30} />

        {/* Animated orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-primary-light rounded-full blur-3xl pointer-events-none"
        />

        {/* Hero content */}
        <motion.div style={{ opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-32 lg:pb-24">
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/40 text-primary text-sm font-semibold mb-6 backdrop-blur-sm"
            >
              <motion.span
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 bg-primary rounded-full"
              />
              New 2026 Models Available Now
            </motion.div>

            {/* Headline — word-by-word */}
            <div className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6">
              {['Ride the', 'Future.', 'Own it.'].map((word, wi) => (
                <motion.div
                  key={wi}
                  initial={{ opacity: 0, y: 40, skewY: 4 }}
                  animate={{ opacity: 1, y: 0, skewY: 0 }}
                  transition={{ delay: 0.3 + wi * 0.13, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={wi === 0 ? '' : wi === 1 ? 'text-primary' : 'text-neutral-300'}
                >
                  {word}
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="text-lg text-neutral-300 leading-relaxed mb-10 max-w-xl"
            >
              Premium electric bicycles engineered for performance, built for intelligence, designed for life.{' '}
              <span className="text-primary font-semibold">Zero emissions.</span> Zero compromise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link to="/bikes" className="btn-primary text-base px-8 py-4">
                  Explore Bikes
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => dispatch(openBookingModal('1'))}
                className="btn-secondary text-base px-8 py-4"
              >
                Book Test Ride
              </motion.button>
            </motion.div>

            {/* Micro stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="flex gap-4 sm:gap-8 mt-12 pt-8 border-t border-white/10"
            >
              {[['10K+', 'Happy Riders'], ['50+', 'Charge Points'], ['6', 'Models'], ['3yr', 'Warranty']].map(([val, label], i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="cursor-default"
                >
                  <div className="text-xl font-black text-white">{val}</div>
                  <div className="text-xs text-neutral-400 mt-0.5">{label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

      </section>

      {/* ===== STATS BANNER ===== */}
      <section className="bg-neutral-900 border-b border-neutral-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
            <StatItem value={10000} suffix="+" label="Happy Riders" delay={0} />
            <StatItem value={150} suffix="km" label="Max Range" delay={0.1} />
            <StatItem value={50} suffix="+" label="Charge Hubs" delay={0.2} />
            <StatItem value={98} suffix="%" label="Satisfaction Rate" delay={0.3} />
          </div>
        </div>
      </section>

      {/* ===== FEATURED BIKES ===== */}
      <section className="py-20 lg:py-28 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <Reveal>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Our Fleet</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 dark:text-white">Featured Bikes</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <motion.div whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400 }}>
                <Link to="/bikes" className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                  View all bikes
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBikes.map((bike, i) => <BikeCard key={bike.id} bike={bike} index={i} />)}
          </div>
        </div>
      </section>

      {/* ===== FEATURES GRID ===== */}
      <section className="py-20 lg:py-28 bg-neutral-50 dark:bg-neutral-800/50 overflow-hidden relative">
        {/* Decorative orb */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Why SwitchBike</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 dark:text-white mb-4">
              Engineered for Riders
            </h2>
            <p className="text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
              Every detail obsessed over. Every feature purposeful. Every ride, extraordinary.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`card p-6 group cursor-default relative overflow-hidden`}
              >
                {/* Gradient bg on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                    transition={{ duration: 0.4 }}
                    className={`mb-4 inline-block ${f.color} group-hover:drop-shadow-[0_0_8px_currentColor] transition-all`}
                  >
                    {f.icon}
                  </motion.div>
                  <h3 className="font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-neutral-900">{f.title}</h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SPLIT ===== */}
      <section className="py-20 lg:py-28 bg-neutral-900 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] opacity-5"
        >
          <svg viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" stroke="#00C853" strokeWidth="1" strokeDasharray="8 4" />
            <circle cx="100" cy="100" r="60" stroke="#00C853" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="100" cy="100" r="40" stroke="#00C853" strokeWidth="1" />
          </svg>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Reveal>
                <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">Compare & Decide</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                  Find Your<br />
                  <span className="text-primary">Perfect Bike</span>
                </h2>
                <p className="text-neutral-400 mb-8 leading-relaxed">
                  Not sure which model is right for you? Compare specs, range, features, and pricing side-by-side to make the confident choice.
                </p>
                <div className="flex flex-wrap gap-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/compare" className="btn-primary">Compare Bikes</Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/pricing" className="btn-secondary">View Pricing</Link>
                  </motion.div>
                </div>
              </Reveal>
            </div>
            <Reveal direction="right">
              <div className="relative">
                <motion.img
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=700&q=80"
                  alt="Compare bikes"
                  className="rounded-2xl w-full object-cover h-72 lg:h-96 shadow-2xl"
                />
                <motion.div
                  initial={{ opacity: 0, x: 20, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute -bottom-4 -left-4 hidden sm:flex card p-4 items-center gap-3 shadow-xl"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-xl">📊</div>
                  <div>
                    <div className="text-sm font-bold text-neutral-900 dark:text-white">Side-by-Side</div>
                    <div className="text-xs text-neutral-500">Compare up to 3 bikes</div>
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="py-20 lg:py-28 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <Reveal>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Real Riders</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 dark:text-white">What They Say</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/reviews" className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                All reviews
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredReviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="card p-6 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    src={review.avatar} alt={review.author} className="w-10 h-10 rounded-full object-cover ring-2 ring-transparent group-hover:ring-primary transition-all" />
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-white text-sm">{review.author}</div>
                    <div className="text-xs text-neutral-400">{review.city}</div>
                  </div>
                  {review.verified && (
                    <span className="ml-auto text-xs text-primary font-semibold flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                      Verified
                    </span>
                  )}
                </div>
                <StarRating rating={review.rating} size="sm" className="mb-3" />
                <h4 className="font-semibold text-neutral-900 dark:text-white text-sm mb-2">"{review.title}"</h4>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm line-clamp-3 leading-relaxed">{review.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 lg:py-28 bg-neutral-50 dark:bg-neutral-800/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-white">Common Questions</h2>
          </Reveal>
          <Reveal delay={0.1} direction="scale">
            <div className="card p-6 lg:p-8">
              {featuredFaqs.map(faq => <FAQItem key={faq.id} question={faq.question} answer={faq.answer} />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="py-20 lg:py-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark" />
        {/* Animated rings */}
        {[120, 200, 280].map((size, i) => (
          <motion.div
            key={size}
            animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.05, 0.15] }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30"
            style={{ width: size * 4, height: size * 4 }}
          />
        ))}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="relative z-10 text-center max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4"
            >
              Ready to Switch?
            </motion.h2>
            <p className="text-white/80 text-lg mb-10">
              Join 10,000+ riders who've already made the switch to smarter, greener mobility.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.div whileHover={{ scale: 1.06, boxShadow: '0 0 32px rgba(255,255,255,0.4)' }} whileTap={{ scale: 0.97 }} className="rounded-full">
                <Link to="/bikes" className="block px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-neutral-100 transition-all">
                  Shop Now
                </Link>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => dispatch(openBookingModal('1'))}
                className="px-8 py-4 border-2 border-white/50 text-white font-bold rounded-full hover:bg-white/10 transition-all"
              >
                Free Test Ride
              </motion.button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
