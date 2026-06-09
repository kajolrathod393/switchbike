import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BikeIcon from '@/components/atoms/BikeIcon';
import Reveal from '@/components/atoms/Reveal';

const footerLinks = {
  Bikes: [
    { label: 'X1 Pro', to: '/bikes/switchbike-x1-pro' },
    { label: 'S2 Commuter', to: '/bikes/switchbike-s2-commuter' },
    { label: 'M3 Mountain', to: '/bikes/switchbike-m3-mountain' },
    { label: 'R5 Racer', to: '/bikes/switchbike-r5-racer' },
    { label: 'All Bikes', to: '/bikes' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Reviews', to: '/reviews' },
    { label: 'Charging Stations', to: '/charging-stations' },
    { label: 'Contact', to: '/contact' },
  ],
  Support: [
    { label: 'Pricing & EMI', to: '/pricing' },
    { label: 'FAQ', to: '/about#faq' },
    { label: 'Compare Bikes', to: '/compare' },
    { label: 'Book Test Ride', to: '/contact' },
  ],
};

const socialLinks = [
  {
    label: 'Instagram', href: '#',
    icon: <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />,
    icon2: <><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /></>,
  },
  {
    label: 'Twitter/X', href: '#',
    icon: <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />,
  },
  {
    label: 'YouTube', href: '#',
    icon: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></>,
  },
  {
    label: 'LinkedIn', href: '#',
    icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-900 dark:bg-neutral-950 text-white">
      {/* Newsletter Banner */}
      <div className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-sm">
                <h3 className="text-xl sm:text-2xl font-bold mb-1">Stay in the loop</h3>
                <p className="text-neutral-400 text-sm sm:text-base">New models, deals, and charging network updates — straight to you.</p>
              </div>
              <form className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto" onSubmit={e => e.preventDefault()}>
                <input type="email" placeholder="your@email.com"
                  className="w-full sm:w-64 px-5 py-3 bg-neutral-800 border border-neutral-700 rounded-full text-white placeholder-neutral-500 focus:outline-none focus:border-primary transition-colors text-sm" />
                <motion.button
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  type="submit" className="btn-primary whitespace-nowrap w-full sm:w-auto justify-center"
                >
                  Subscribe
                </motion.button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center group-hover:shadow-glow transition-all p-1.5">
                <BikeIcon className="w-full h-full" color="white" />
              </div>
              <span className="text-xl font-black">Switch<span className="text-primary">Bike</span></span>
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6 max-w-sm">
              Building the future of urban mobility. Premium electric bikes engineered for performance, built for life.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socialLinks.map((s, i) => (
                <motion.a
                  key={s.label} href={s.href} aria-label={s.label}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-primary flex items-center justify-center transition-colors hover:shadow-glow group">
                  <svg className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {s.icon}{s.icon2}
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-neutral-400 hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-sm">© 2026 SwitchBike Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
              <a key={link} href="#" className="text-neutral-500 hover:text-neutral-300 text-sm transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
