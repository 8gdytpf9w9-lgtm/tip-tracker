const STORAGE_KEY = 'tip_tracker_trips';

export function getTrips() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveTrips(trips) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
}

export function addTrip(trip) {
  const trips = getTrips();
  const newTrip = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    datetime: trip.datetime || new Date().toISOString(),
    amount: Number(trip.amount),
    note: trip.note || '',
    createdAt: new Date().toISOString(),
  };
  trips.unshift(newTrip);
  saveTrips(trips);
  return newTrip;
}

export function updateTrip(id, updates) {
  const trips = getTrips();
  const idx = trips.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  trips[idx] = { ...trips[idx], ...updates, amount: Number(updates.amount) };
  saveTrips(trips);
  return trips[idx];
}

export function deleteTrip(id) {
  const trips = getTrips().filter((t) => t.id !== id);
  saveTrips(trips);
  return trips;
}
