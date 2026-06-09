import { useState } from 'react';
import { motion } from 'framer-motion';
import PageHero from '@/components/organisms/PageHero';
import Reveal from '@/components/atoms/Reveal';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { bikes } from '@/data/bikes';
import { calculateEMI, formatCurrency } from '@/utils/emiCalculator';
import { useAppDispatch } from '@/store/hooks';
import { openBookingModal } from '@/store/slices/uiSlice';
import { cn } from '@/utils/cn';

export default function PricingPage() {
  const dispatch = useAppDispatch();
  const [selectedBike, setSelectedBike] = useState(bikes[0].id);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [tenure, setTenure] = useState(24);
  const [interestRate, setInterestRate] = useState(8.99);

  const bike = bikes.find(b => b.id === selectedBike)!;
  const downPayment = Math.round(bike.price * downPaymentPct / 100);
  const loanAmount = bike.price - downPayment;
  const result = calculateEMI(loanAmount, interestRate, tenure);

  const chartData = [12, 18, 24, 36].map(t => ({
    months: `${t}mo`,
    emi: calculateEMI(loanAmount, interestRate, t).emi,
    zeroEmi: Math.round(loanAmount / t),
  }));

  const tenureOptions = [
    { value: 6, label: '6 months', note: '0% interest*' },
    { value: 12, label: '12 months', note: '0% interest*' },
    { value: 24, label: '24 months', note: 'Most popular' },
    { value: 36, label: '36 months', note: 'Lowest EMI' },
  ];

  // Range calculator
  const [ridersWeight, setRidersWeight] = useState(75);
  const [terrainType, setTerrainType] = useState<'flat' | 'hilly'>('flat');
  const [mode, setMode] = useState<'eco' | 'city' | 'sport'>('city');
  const terrainFactor = terrainType === 'hilly' ? 0.75 : 1;
  const modeFactor = { eco: 1.15, city: 1, sport: 0.75 }[mode];
  const weightFactor = Math.max(0.7, 1 - (ridersWeight - 70) * 0.004);
  const estimatedRange = Math.round(bike.specs.range * terrainFactor * modeFactor * weightFactor);

  return (
    <>
      <PageHero
        eyebrow="Financing"
        title="Pricing & EMI"
        description="0% interest plans, flexible tenures, and transparent pricing — riding electric has never been more accessible."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* ---- EMI Calculator ---- */}
          <Reveal direction="left">
          <div className="card p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">EMI Calculator</h2>

            {/* Bike selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-neutral-600 dark:text-neutral-300 mb-2">Select Bike</label>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                {bikes.map(b => (
                  <button key={b.id} onClick={() => setSelectedBike(b.id)}
                    className={cn('flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all text-sm',
                      selectedBike === b.id
                        ? 'border-primary bg-primary/5 text-neutral-900 dark:text-white'
                        : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:border-primary/50')}>
                    <img src={b.images[0]} alt={b.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold truncate text-xs">{b.name}</div>
                      <div className="text-primary text-xs">{formatCurrency(b.price)}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-neutral-700 dark:text-neutral-300">Down Payment</span>
                  <span className="font-bold text-neutral-900 dark:text-white">{downPaymentPct}% — {formatCurrency(downPayment)}</span>
                </div>
                <input type="range" min={10} max={60} step={5} value={downPaymentPct}
                  onChange={e => setDownPaymentPct(Number(e.target.value))} className="w-full accent-primary" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-neutral-700 dark:text-neutral-300">Loan Amount</span>
                  <span className="font-bold text-neutral-900 dark:text-white">{formatCurrency(loanAmount)}</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-3">
                  <span className="font-medium text-neutral-700 dark:text-neutral-300">Tenure</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {tenureOptions.map(t => (
                    <button key={t.value} onClick={() => { setTenure(t.value); setInterestRate(t.value <= 12 ? 0 : 8.99); }}
                      className={cn('py-2 px-1 rounded-xl border text-center transition-all',
                        tenure === t.value
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-neutral-200 dark:border-neutral-700 text-neutral-500 hover:border-primary/50')}>
                      <div className="font-bold text-xs">{t.label}</div>
                      <div className="text-[10px] mt-0.5 opacity-70">{t.note}</div>
                    </button>
                  ))}
                </div>
              </div>

              {tenure > 12 && (
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">Interest Rate</span>
                    <span className="font-bold text-neutral-900 dark:text-white">{interestRate}% p.a.</span>
                  </div>
                  <input type="range" min={7} max={18} step={0.5} value={interestRate}
                    onChange={e => setInterestRate(Number(e.target.value))} className="w-full accent-primary" />
                </div>
              )}
            </div>

            {/* Result card */}
            <motion.div key={`${selectedBike}-${downPaymentPct}-${tenure}-${interestRate}`}
              initial={{ scale: 0.97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="mt-6 p-6 bg-neutral-900 dark:bg-neutral-950 rounded-2xl">
              <div className="text-center mb-4">
                <div className="text-5xl font-black text-white">{formatCurrency(result.emi)}</div>
                <div className="text-neutral-400 text-sm mt-1">per month for {tenure} months</div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-neutral-800">
                {[
                  { label: 'Down Payment', value: formatCurrency(downPayment) },
                  { label: 'Total Interest', value: formatCurrency(result.totalInterest) },
                  { label: 'Total Amount', value: formatCurrency(result.totalAmount + downPayment) },
                ].map(item => (
                  <div key={item.label} className="text-center">
                    <div className="text-sm font-bold text-white">{item.value}</div>
                    <div className="text-xs text-neutral-500 mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => dispatch(openBookingModal(selectedBike))}
              className="btn-primary w-full mt-4 py-3.5"
            >
              Book Test Ride for {bike.name}
            </motion.button>
          </div>
          </Reveal>

          {/* ---- Right column ---- */}
          <Reveal direction="right" delay={0.1}>
          <div className="space-y-8">
            {/* EMI chart */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">EMI vs Tenure</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                  <XAxis dataKey="months" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${Math.round(v / 1000)}K`} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                  <Line type="monotone" dataKey="emi" stroke="#00C853" strokeWidth={2.5} dot={{ fill: '#00C853', r: 4 }} name="With Interest" />
                  <Line type="monotone" dataKey="zeroEmi" stroke="#888" strokeWidth={1.5} dot={false} strokeDasharray="4 4" name="0% EMI" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Range Calculator */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">Range Calculator</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-neutral-600 dark:text-neutral-300">Rider Weight</span>
                    <span className="font-bold text-neutral-900 dark:text-white">{ridersWeight} kg</span>
                  </div>
                  <input type="range" min={50} max={130} step={5} value={ridersWeight}
                    onChange={e => setRidersWeight(Number(e.target.value))} className="w-full accent-primary" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(['flat', 'hilly'] as const).map(t => (
                    <button key={t} onClick={() => setTerrainType(t)}
                      className={cn('py-2.5 rounded-xl border text-sm font-medium capitalize transition-all',
                        terrainType === t ? 'border-primary bg-primary/5 text-primary' : 'border-neutral-200 dark:border-neutral-700 text-neutral-500')}>
                      {t === 'flat' ? '🏙️ Flat City' : '⛰️ Hilly'}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(['eco', 'city', 'sport'] as const).map(m => (
                    <button key={m} onClick={() => setMode(m)}
                      className={cn('py-2 rounded-xl border text-xs font-medium capitalize transition-all',
                        mode === m ? 'border-primary bg-primary/5 text-primary' : 'border-neutral-200 dark:border-neutral-700 text-neutral-500')}>
                      {m}
                    </button>
                  ))}
                </div>
                <div className="text-center p-4 bg-neutral-50 dark:bg-neutral-800 rounded-2xl">
                  <div className="text-4xl font-black text-primary">{estimatedRange} km</div>
                  <div className="text-sm text-neutral-400 mt-1">Estimated range for {bike.name}</div>
                </div>
              </div>
            </div>

            {/* Pricing table */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">All Model Pricing</h3>
              <div className="space-y-3">
                {bikes.map(b => (
                  <div key={b.id} className={cn('flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer',
                    selectedBike === b.id ? 'bg-primary/5 border border-primary/20' : 'hover:bg-neutral-50 dark:hover:bg-neutral-800')}
                    onClick={() => setSelectedBike(b.id)}>
                    <img src={b.images[0]} alt={b.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-neutral-900 dark:text-white">{b.name}</div>
                      <div className="text-xs text-neutral-400 capitalize">{b.category}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-neutral-900 dark:text-white text-sm">{formatCurrency(b.price)}</div>
                      <div className="text-xs text-primary">EMI from ₹{Math.round(b.price * 0.8 / 24 / 100) * 100}/mo</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
