import type { ChargingStation } from '@/types';

export const chargingStations: ChargingStation[] = [
  { id: 'cs1', name: 'SwitchBike Hub — MG Road', address: 'No. 45, MG Road, Bangalore', lat: 12.9716, lng: 77.5946, type: 'fast', slots: 8, available: 5, hours: '24/7', city: 'Bangalore' },
  { id: 'cs2', name: 'SwitchBike Hub — Koramangala', address: '80 Feet Road, Koramangala, Bangalore', lat: 12.9352, lng: 77.6245, type: 'fast', slots: 6, available: 2, hours: '6AM – 11PM', city: 'Bangalore' },
  { id: 'cs3', name: 'SwitchPoint — Indiranagar', address: '100 Feet Rd, Indiranagar, Bangalore', lat: 12.9784, lng: 77.6408, type: 'standard', slots: 4, available: 4, hours: '7AM – 10PM', city: 'Bangalore' },
  { id: 'cs4', name: 'SwitchBike Hub — Bandra', address: 'Hill Road, Bandra West, Mumbai', lat: 19.0596, lng: 72.8295, type: 'fast', slots: 10, available: 7, hours: '24/7', city: 'Mumbai' },
  { id: 'cs5', name: 'SwitchPoint — Andheri', address: 'Andheri West, Mumbai', lat: 19.1197, lng: 72.8464, type: 'standard', slots: 6, available: 3, hours: '6AM – 11PM', city: 'Mumbai' },
  { id: 'cs6', name: 'SwitchBike Hub — Connaught Place', address: 'Block N, Connaught Place, New Delhi', lat: 28.6328, lng: 77.2197, type: 'fast', slots: 12, available: 9, hours: '24/7', city: 'Delhi' },
  { id: 'cs7', name: 'SwitchPoint — Lajpat Nagar', address: 'Lajpat Nagar II, New Delhi', lat: 28.5677, lng: 77.2432, type: 'standard', slots: 4, available: 1, hours: '8AM – 10PM', city: 'Delhi' },
  { id: 'cs8', name: 'SwitchBike Hub — Banjara Hills', address: 'Road No.1, Banjara Hills, Hyderabad', lat: 17.4150, lng: 78.4347, type: 'fast', slots: 8, available: 6, hours: '24/7', city: 'Hyderabad' },
  { id: 'cs9', name: 'SwitchPoint — Jubilee Hills', address: 'Jubilee Hills, Hyderabad', lat: 17.4316, lng: 78.4071, type: 'standard', slots: 4, available: 2, hours: '7AM – 9PM', city: 'Hyderabad' },
  { id: 'cs10', name: 'SwitchBike Hub — Anna Nagar', address: '2nd Avenue, Anna Nagar, Chennai', lat: 13.0859, lng: 80.2103, type: 'fast', slots: 8, available: 4, hours: '24/7', city: 'Chennai' },
  { id: 'cs11', name: 'SwitchPoint — T Nagar', address: 'Pondy Bazaar, T Nagar, Chennai', lat: 13.0418, lng: 80.2341, type: 'standard', slots: 6, available: 5, hours: '6AM – 10PM', city: 'Chennai' },
  { id: 'cs12', name: 'SwitchBike Hub — FC Road', address: 'Fergusson College Rd, Pune', lat: 18.5235, lng: 73.8477, type: 'fast', slots: 6, available: 3, hours: '24/7', city: 'Pune' },
];
