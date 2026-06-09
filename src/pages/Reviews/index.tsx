import { useState } from 'react';
import { motion } from 'framer-motion';
import PageHero from '@/components/organisms/PageHero';
import Reveal from '@/components/atoms/Reveal';
import { reviews } from '@/data/reviews';
import { bikes } from '@/data/bikes';
import StarRating from '@/components/atoms/StarRating';
import { cn } from '@/utils/cn';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

export default function ReviewsPage() {
  const [filterBike, setFilterBike] = useState('all');
  const [filterRating, setFilterRating] = useState(0);
  const [sort, setSort] = useState<'newest' | 'helpful' | 'rating'>('newest');

  const filtered = reviews
    .filter(r => {
      if (filterBike !== 'all' && r.bikeId !== filterBike) return false;
      if (filterRating > 0 && r.rating < filterRating) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === 'helpful') return b.helpful - a.helpful;
      if (sort === 'rating') return b.rating - a.rating;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  const ratingDist = [5, 4, 3, 2, 1].map(r => ({
    star: `${r}★`,
    count: reviews.filter(rev => Math.floor(rev.rating) === r).length,
  }));

  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Customer Reviews"
        description="Real stories from real riders. Unfiltered, honest, and from the saddle."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Rating overview */}
            <div className="card p-6 text-center">
              <div className="text-6xl font-black text-neutral-900 dark:text-white">{avgRating}</div>
              <StarRating rating={Number(avgRating)} className="justify-center my-2" size="lg" />
              <div className="text-sm text-neutral-400">{reviews.length} reviews</div>
            </div>

            <div className="card p-5">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-3 text-sm">Rating Distribution</h3>
              <ResponsiveContainer width="100%" height={130}>
                <BarChart data={ratingDist} layout="vertical" margin={{ left: 0, right: 0 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="star" tick={{ fontSize: 11 }} width={24} />
                  <Bar dataKey="count" radius={4}>
                    {ratingDist.map((_, i) => (
                      <Cell key={i} fill={i === 0 ? '#00C853' : i === 1 ? '#4ADE80' : '#888'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Filters */}
            <div className="card p-5">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-3 text-sm">Filter by Bike</h3>
              <div className="space-y-1">
                <button onClick={() => setFilterBike('all')}
                  className={cn('w-full text-left text-sm px-3 py-2 rounded-lg transition-colors',
                    filterBike === 'all' ? 'bg-primary/10 text-primary font-medium' : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800')}>
                  All Bikes
                </button>
                {bikes.map(b => (
                  <button key={b.id} onClick={() => setFilterBike(b.id)}
                    className={cn('w-full text-left text-sm px-3 py-2 rounded-lg transition-colors',
                      filterBike === b.id ? 'bg-primary/10 text-primary font-medium' : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800')}>
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-3 text-sm">Minimum Rating</h3>
              <div className="space-y-1">
                {[0, 4, 3].map(r => (
                  <button key={r} onClick={() => setFilterRating(r)}
                    className={cn('w-full flex items-center gap-2 text-sm px-3 py-2 rounded-lg transition-colors',
                      filterRating === r ? 'bg-primary/10 text-primary font-medium' : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800')}>
                    {r === 0 ? 'All Ratings' : <><StarRating rating={r} size="sm" /><span>& above</span></>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews list */}
          <div className="lg:col-span-3">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm text-neutral-500">{filtered.length} reviews</span>
              <div className="flex gap-2">
                {(['newest', 'helpful', 'rating'] as const).map(s => (
                  <button key={s} onClick={() => setSort(s)}
                    className={cn('px-4 py-2 rounded-full text-sm font-medium transition-all capitalize',
                      sort === s ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300')}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filtered.map((review, i) => {
                const bike = bikes.find(b => b.id === review.bikeId);
                return (
                  <motion.div key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -2, transition: { duration: 0.2 } }}
                    className="card p-6">
                    <div className="flex items-start gap-4">
                      <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                          <div>
                            <span className="font-semibold text-neutral-900 dark:text-white">{review.author}</span>
                            {review.verified && (
                              <span className="ml-2 text-xs text-primary font-medium">✓ Verified</span>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <StarRating rating={review.rating} size="sm" />
                            <span className="text-xs text-neutral-400">{review.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs text-neutral-400">{review.city}</span>
                          {bike && (
                            <span className="text-xs text-neutral-300 dark:text-neutral-600">·</span>
                          )}
                          {bike && (
                            <span className="text-xs text-neutral-400">{bike.name}</span>
                          )}
                        </div>
                        <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">"{review.title}"</h4>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{review.body}</p>
                        <div className="flex items-center gap-2 mt-4 text-xs text-neutral-400">
                          <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" />
                              <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                            </svg>
                            Helpful ({review.helpful})
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
