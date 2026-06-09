import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { closeBookingModal } from '@/store/slices/uiSlice';
import { bikes } from '@/data/bikes';
import { useState } from 'react';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Valid phone number required'),
  city: z.string().min(2, 'City is required'),
  date: z.string().min(1, 'Please select a date'),
});

type FormData = z.infer<typeof schema>;

export default function BookingModal() {
  const dispatch = useAppDispatch();
  const { bookingModalOpen, bookingBikeId } = useAppSelector(s => s.ui);
  const [submitted, setSubmitted] = useState(false);
  const bike = bikes.find(b => b.id === bookingBikeId);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await new Promise(r => setTimeout(r, 1000));
    console.log('Booking:', { ...data, bikeId: bookingBikeId });
    setSubmitted(true);
  };

  const handleClose = () => {
    dispatch(closeBookingModal());
    setTimeout(() => { reset(); setSubmitted(false); }, 300);
  };

  const inputClass = 'w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-primary transition-colors text-sm';

  return (
    <AnimatePresence>
      {bookingModalOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={e => { if (e.target === e.currentTarget) handleClose(); }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }} transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-md bg-white dark:bg-neutral-800 rounded-3xl shadow-2xl overflow-hidden">
            {submitted ? (
              <div className="p-10 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">Ride Booked!</h3>
                <p className="text-neutral-500 dark:text-neutral-400 mb-6">
                  Our team will confirm your test ride slot within 24 hours via email and phone.
                </p>
                <button onClick={handleClose} className="btn-primary w-full py-3">Done</button>
              </div>
            ) : (
              <>
                <div className="relative bg-gradient-to-br from-neutral-900 to-neutral-800 p-6">
                  <button onClick={handleClose}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <h2 className="text-xl font-bold text-white mb-1">Book a Test Ride</h2>
                  {bike && <p className="text-neutral-400 text-sm">for {bike.name}</p>}
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input {...register('name')} placeholder="Full Name" className={inputClass} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <input {...register('phone')} placeholder="Phone Number" className={inputClass} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div>
                    <input {...register('email')} placeholder="Email Address" className={inputClass} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input {...register('city')} placeholder="Your City" className={inputClass} />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                    </div>
                    <div>
                      <input {...register('date')} type="date" min={new Date().toISOString().split('T')[0]} className={inputClass} />
                      {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                    </div>
                  </div>
                  <button type="submit" disabled={isSubmitting}
                    className="btn-primary w-full py-3.5 text-base disabled:opacity-60">
                    {isSubmitting ? 'Booking…' : 'Confirm Test Ride'}
                  </button>
                  <p className="text-center text-xs text-neutral-400">
                    Free of charge. No obligations. Confirmation within 24h.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
