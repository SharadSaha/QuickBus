import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftRight, Calendar, MapPin } from 'lucide-react';
import { useSearch } from '../hooks/useSearch';
import { useAuth } from '../context/AuthContext';

interface Errors {
  from?: string;
  to?: string;
  date?: string;
}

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

const SearchBox = () => {
  const navigate = useNavigate();
  const { params, setParams } = useSearch();
  const { user } = useAuth();
  const [errors, setErrors] = useState<Errors>({});

  const validate = () => {
    const next: Errors = {};
    if (!params.from) next.from = 'From is required';
    if (!params.to) next.to = 'To is required';
    if (!params.date) next.date = 'Date is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (!user) {
      navigate('/login', { state: { from: '/search-results' } });
      return;
    }
    navigate('/search-results');
  };

  const swap = () => {
    setParams({ ...params, from: params.to, to: params.from });
  };

  return (
    <form onSubmit={submit} className="card p-6 -mt-24 max-w-5xl mx-auto">
      <div className="grid gap-4 md:grid-cols-12 items-end">
        <div className="md:col-span-4">
          <label className="text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#D84E55]" /> From
          </label>
          <select
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 focus:border-[#D84E55] focus:outline-none"
            value={params.from}
            onChange={(e) => setParams({ ...params, from: e.target.value })}
          >
            <option value="">Select city</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.from && <p className="mt-1 text-xs text-red-500">{errors.from}</p>}
        </div>
        <div className="flex justify-center md:col-span-1">
          <button
            type="button"
            onClick={swap}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-[#D84E55] shadow-sm transition hover:shadow-md"
            aria-label="Swap"
          >
            <ArrowLeftRight />
          </button>
        </div>
        <div className="md:col-span-4">
          <label className="text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#D84E55]" /> To
          </label>
          <select
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 focus:border-[#D84E55] focus:outline-none"
            value={params.to}
            onChange={(e) => setParams({ ...params, to: e.target.value })}
          >
            <option value="">Select city</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.to && <p className="mt-1 text-xs text-red-500">{errors.to}</p>}
        </div>
        <div className="md:col-span-3">
          <label className="text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#D84E55]" /> Date
          </label>
          <input
            type="date"
            min={new Date().toISOString().split('T')[0]}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 focus:border-[#D84E55] focus:outline-none"
            value={params.date}
            onChange={(e) => setParams({ ...params, date: e.target.value })}
          />
          {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
        </div>
        <div className="md:col-span-12 flex justify-end">
          <button
            type="submit"
            className="btn-primary flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold uppercase tracking-wide"
          >
            Search Buses
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBox;
