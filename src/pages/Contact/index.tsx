import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import type { ContactForm } from '@/types';
import PageHero from '@/components/organisms/PageHero';
import Reveal from '@/components/atoms/Reveal';

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

type FormData = z.infer<typeof schema>;

const contactInfo = [
  { icon: '📞', label: 'Sales & Support', value: '+91 80 4567 8900', sub: 'Mon–Sat, 9AM–8PM' },
  { icon: '📧', label: 'Email Us', value: 'hello@switchbike.in', sub: 'Reply within 24 hours' },
  { icon: '📍', label: 'Head Office', value: 'Koramangala, Bangalore', sub: 'Karnataka 560095' },
  { icon: '🔧', label: 'Service Centers', value: '30+ cities', sub: 'Find nearest center' },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await new Promise(r => setTimeout(r, 1200));
    console.log('Contact form:', data);
    setSubmitted(true);
  };

  const inputClass = 'w-full px-4 py-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-primary transition-colors text-sm';

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Questions, test rides, dealership inquiries — we're always here to help."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((info, i) => (
              <motion.div key={info.label}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="card p-5 flex items-start gap-4">
                <div className="text-2xl flex-shrink-0">{info.icon}</div>
                <div>
                  <div className="text-xs text-neutral-400 font-medium uppercase tracking-wide mb-0.5">{info.label}</div>
                  <div className="font-semibold text-neutral-900 dark:text-white text-sm">{info.value}</div>
                  <div className="text-xs text-neutral-400 mt-0.5">{info.sub}</div>
                </div>
              </motion.div>
            ))}

            {/* Social */}
            <div className="card p-5">
              <p className="text-sm font-semibold text-neutral-900 dark:text-white mb-3">Follow Us</p>
              <div className="flex gap-3">
                {['Instagram', 'Twitter', 'YouTube', 'LinkedIn'].map(s => (
                  <a key={s} href="#" className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-neutral-700 flex items-center justify-center text-xs font-bold text-neutral-500 hover:bg-primary hover:text-white transition-all">
                    {s[0]}
                  </a>
                ))}
              </div>
            </div>

            {/* Test ride CTA */}
            <div className="card p-5 bg-primary border-0">
              <p className="text-white font-bold mb-1">Free Test Ride</p>
              <p className="text-white/80 text-sm mb-4">Try any SwitchBike at your nearest center — completely free, no purchase obligation.</p>
              <a href="#form" className="block text-center py-2.5 bg-white text-primary font-bold rounded-full text-sm hover:bg-neutral-100 transition-colors">
                Book via form →
              </a>
            </div>
          </div>

          {/* Contact form */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-3">
            <div className="card p-6 lg:p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-neutral-500 dark:text-neutral-400">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5 uppercase tracking-wide">Full Name *</label>
                        <input {...register('name')} placeholder="Rahul Sharma" className={inputClass} />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5 uppercase tracking-wide">Email *</label>
                        <input {...register('email')} placeholder="you@email.com" className={inputClass} />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5 uppercase tracking-wide">Phone</label>
                        <input {...register('phone')} placeholder="+91 98765 43210" className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5 uppercase tracking-wide">Subject *</label>
                        <select {...register('subject')} className={inputClass}>
                          <option value="">Select a topic</option>
                          <option value="test-ride">Book Test Ride</option>
                          <option value="purchase">Purchase Enquiry</option>
                          <option value="service">Service & Warranty</option>
                          <option value="dealer">Dealership</option>
                          <option value="press">Press & Media</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5 uppercase tracking-wide">Message *</label>
                      <textarea {...register('message')} rows={5} placeholder="Tell us how we can help you…"
                        className={inputClass + ' resize-none'} />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                    </div>

                    <button type="submit" disabled={isSubmitting}
                      className="btn-primary w-full py-4 text-base disabled:opacity-60">
                      {isSubmitting ? 'Sending…' : 'Send Message'}
                      {!isSubmitting && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
