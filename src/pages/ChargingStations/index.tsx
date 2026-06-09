import { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { chargingStations } from '@/data/chargingStations';
import { cn } from '@/utils/cn';
import PageHero from '@/components/organisms/PageHero';

const MapView = lazy(() => import('./MapView'));

const cities = ['All', ...Array.from(new Set(chargingStations.map(s => s.city)))];

export default function ChargingStationsPage() {
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedStation, setSelectedStation] = useState<string | null>(null);

  const filtered = selectedCity === 'All'
    ? chargingStations
    : chargingStations.filter(s => s.city === selectedCity);

  const totalSlots = filtered.reduce((s, st) => s + st.slots, 0);
  const availableSlots = filtered.reduce((s, st) => s + st.available, 0);
  const fastCount = filtered.filter(s => s.type === 'fast').length;

  return (
    <>
      <PageHero
        eyebrow="Network"
        title="Charging Stations"
        description={`Find the nearest SwitchBike charge hub. Real-time slot availability across ${chargingStations.length} locations.`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
          {[
            { label: 'Total Hubs', value: filtered.length, icon: '📍' },
            { label: 'Fast Chargers', value: fastCount, icon: '⚡' },
            { label: 'Available Now', value: `${availableSlots}/${totalSlots}`, icon: '🟢' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="card p-4 text-center cursor-default"
            >
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-2xl font-black text-neutral-900 dark:text-white">{s.value}</div>
              <div className="text-xs text-neutral-400">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* City filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {cities.map(city => (
            <button key={city} onClick={() => setSelectedCity(city)}
              className={cn('px-4 py-2 rounded-full text-sm font-medium transition-all',
                selectedCity === city
                  ? 'bg-primary text-white'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700')}>
              {city}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Station list */}
          <div className="lg:col-span-2 space-y-3 max-h-[400px] lg:max-h-[600px] overflow-y-auto pr-1">
            {filtered.map((station, i) => (
              <motion.div key={station.id}
                initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedStation(station.id)}
                className={cn('card p-4 cursor-pointer transition-all hover:-translate-y-0.5',
                  selectedStation === station.id ? 'border-primary ring-1 ring-primary/30' : '')}>
                <div className="flex items-start gap-3">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg',
                    station.type === 'fast' ? 'bg-primary/10' : 'bg-blue-500/10')}>
                    {station.type === 'fast' ? '⚡' : '🔌'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm text-neutral-900 dark:text-white truncate">{station.name}</h3>
                    <p className="text-xs text-neutral-400 mt-0.5 line-clamp-1">{station.address}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full',
                        station.type === 'fast' ? 'bg-primary/10 text-primary' : 'bg-blue-500/10 text-blue-500')}>
                        {station.type === 'fast' ? 'Fast Charge' : 'Standard'}
                      </span>
                      <span className="text-xs text-neutral-400">{station.hours}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={cn('text-lg font-black', station.available > 0 ? 'text-primary' : 'text-red-500')}>
                      {station.available}
                    </div>
                    <div className="text-xs text-neutral-400">/{station.slots} free</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden h-[350px] lg:h-[600px] bg-neutral-100 dark:bg-neutral-800">
            <Suspense fallback={
              <div className="h-full flex items-center justify-center text-neutral-400">
                <div className="text-center">
                  <div className="text-3xl mb-2">🗺️</div>
                  <p>Loading map…</p>
                </div>
              </div>
            }>
              <MapView stations={filtered} selectedId={selectedStation} onSelect={setSelectedStation} />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
}
