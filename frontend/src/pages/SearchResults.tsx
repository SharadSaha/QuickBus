import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchBuses } from '../lib/api';
import { useSearch } from '../hooks/useSearch';
import Navbar from '../components/Navbar';
import { Bus, BusType } from '../types/bus';
import BusCard from '../components/BusCard';

type DepartureSlot = 'Morning' | 'Afternoon' | 'Evening' | 'Night';

const slots: Record<DepartureSlot, [number, number]> = {
  Morning: [5, 12],
  Afternoon: [12, 17],
  Evening: [17, 21],
  Night: [21, 24]
};

const SearchResults = () => {
  const { params } = useSearch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [buses, setBuses] = useState<Bus[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<BusType | 'All'>('All');
  const [price, setPrice] = useState(2000);
  const [slotFilter, setSlotFilter] = useState<DepartureSlot[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!params.from || !params.to || !params.date) return;
      setLoading(true);
      try {
        const data = await fetchBuses(params.from, params.to, params.date);
        setBuses(data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Unable to fetch buses. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [params]);

  const filtered = useMemo(() => {
    return buses.filter((bus) => {
      if (typeFilter !== 'All' && bus.type !== typeFilter) return false;
      if (bus.price > price) return false;
      if (slotFilter.length) {
        const hour = Number(bus.departureTime.split(':')[0]);
        const inSlot = slotFilter.some((slot) => {
          const [start, end] = slots[slot];
          return hour >= start && hour < end;
        });
        if (!inSlot) return false;
      }
      return true;
    });
  }, [buses, typeFilter, price, slotFilter]);

  const handleSlotToggle = (slot: DepartureSlot) => {
    setSlotFilter((prev) => {
      const exists = prev.includes(slot);
      if (exists) return prev.filter((s) => s !== slot);
      return [...prev, slot];
    });
  };

  const handleViewSeats = (id: string) => navigate(`/seat-selection/${id}`);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:border-[#D84E55] hover:text-[#D84E55]"
        >
          ← Back
        </button>
        <header className="mb-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-gray-500">
              {params.from} → {params.to} • {params.date}
            </p>
            <h2 className="text-2xl font-bold text-gray-900">Available buses</h2>
          </div>
        </header>
        <div className="grid gap-6 md:grid-cols-4">
          <aside className="card p-5 space-y-5 md:col-span-1">
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Bus Type</p>
              <div className="space-y-2 text-sm">
                {(['All', 'AC', 'Non-AC', 'Sleeper', 'Seater'] as (BusType | 'All')[]).map((type) => (
                  <label key={type} className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={typeFilter === type}
                      onChange={() => setTypeFilter(type)}
                    />
                    {type}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Departure time</p>
              <div className="space-y-2 text-sm">
                {(Object.keys(slots) as DepartureSlot[]).map((slot) => (
                  <label key={slot} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={slotFilter.includes(slot)}
                      onChange={() => handleSlotToggle(slot)}
                    />
                    {slot}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Price range</p>
              <input
                type="range"
                min={300}
                max={3000}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full accent-[#D84E55]"
              />
              <p className="mt-1 text-sm text-gray-600">Up to ₹{price}</p>
            </div>
          </aside>
          <section className="space-y-4 md:col-span-3">
            {loading &&
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="card h-28 animate-pulse bg-white/70" />
              ))}
            {!loading && error && <p className="text-red-500">{error}</p>}
            {!loading && !error && filtered.length === 0 && (
              <p className="text-gray-500">No buses match these filters.</p>
            )}
            {!loading &&
              !error &&
              filtered.map((bus) => <BusCard key={bus._id} bus={bus} onViewSeats={handleViewSeats} />)}
          </section>
        </div>
      </main>
    </div>
  );
};

export default SearchResults;
