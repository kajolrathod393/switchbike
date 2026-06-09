import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { ChargingStation } from '@/types';
import 'leaflet/dist/leaflet.css';

// Fix default Leaflet marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const fastIcon = L.divIcon({
  className: '',
  html: `<div style="background:#00C853;color:white;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)">⚡</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const standardIcon = L.divIcon({
  className: '',
  html: `<div style="background:#3B82F6;color:white;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)">🔌</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

function FlyTo({ stations, selectedId }: { stations: ChargingStation[]; selectedId: string | null }) {
  const map = useMap();
  useEffect(() => {
    if (selectedId) {
      const st = stations.find(s => s.id === selectedId);
      if (st) map.flyTo([st.lat, st.lng], 14, { duration: 1 });
    }
  }, [selectedId, map, stations]);
  return null;
}

interface Props {
  stations: ChargingStation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function MapView({ stations, selectedId, onSelect }: Props) {
  const center = stations.length > 0
    ? [stations[0].lat, stations[0].lng] as [number, number]
    : [20.5937, 78.9629] as [number, number];

  return (
    <MapContainer center={center} zoom={5} style={{ height: '100%', width: '100%' }} className="rounded-2xl">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <FlyTo stations={stations} selectedId={selectedId} />
      {stations.map(station => (
        <Marker
          key={station.id}
          position={[station.lat, station.lng]}
          icon={station.type === 'fast' ? fastIcon : standardIcon}
          eventHandlers={{ click: () => onSelect(station.id) }}
        >
          <Popup>
            <div className="p-1 min-w-[180px]">
              <strong className="block text-sm">{station.name}</strong>
              <p className="text-xs text-gray-500 mt-1">{station.address}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-medium" style={{ color: station.type === 'fast' ? '#00C853' : '#3B82F6' }}>
                  {station.type === 'fast' ? '⚡ Fast Charge' : '🔌 Standard'}
                </span>
                <span className="text-xs font-bold" style={{ color: station.available > 0 ? '#00C853' : '#EF4444' }}>
                  {station.available}/{station.slots} free
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">{station.hours}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
