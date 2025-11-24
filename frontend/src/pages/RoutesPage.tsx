import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const cities = [
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Mumbai',
  'Pune',
  'Delhi',
  'Jaipur',
  'Ahmedabad',
  'Kolkata',
  'Lucknow',
  'Chandigarh',
  'Kochi',
  'Trivandrum',
  'Goa',
  'Indore',
  'Bhopal',
  'Nagpur',
  'Surat',
  'Patna',
  'Vizag'
];

const popularPairs = [
  ['Bangalore', 'Hyderabad'],
  ['Bangalore', 'Chennai'],
  ['Mumbai', 'Pune'],
  ['Delhi', 'Jaipur'],
  ['Ahmedabad', 'Surat'],
  ['Kolkata', 'Patna'],
  ['Hyderabad', 'Vizag'],
  ['Goa', 'Mumbai']
];

const RoutesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:border-[#D84E55] hover:text-[#D84E55]"
        >
          ← Back
        </button>
        <header className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#D84E55]">Network</p>
          <h1 className="text-3xl font-bold text-gray-900">All supported cities & popular routes</h1>
          <p className="text-gray-600">
            Plan trips across 20 cities with multiple daily buses seeded per route for instant seat selection.
          </p>
        </header>
        <section className="card p-5">
          <p className="text-sm font-semibold text-gray-700 mb-3">Supported cities</p>
          <div className="grid gap-2 md:grid-cols-4 text-sm text-gray-700">
            {cities.map((city) => (
              <div key={city} className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2">
                <MapPin className="h-4 w-4 text-[#D84E55]" />
                <span>{city}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="space-y-3">
          <p className="text-sm font-semibold text-gray-700">Popular routes</p>
          <div className="grid gap-4 md:grid-cols-2">
            {popularPairs.map(([from, to], idx) => (
              <div key={`${from}-${to}`} className="card p-4 flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {from} → {to}
                  </p>
                  <p className="text-xs text-gray-500">Daily | Multiple bus types | Instant seat lock</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Typical duration</p>
                  <p className="text-lg font-bold text-[#D84E55]">{6 + (idx % 3)}h {30 - (idx % 2) * 15}m</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default RoutesPage;
