import { BadgePercent, Gift } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useToast } from '../context/ToastContext';

const offers = [
  { title: 'WELCOME50', desc: 'Flat ₹50 off on first booking', terms: 'One-time use, min fare ₹500' },
  { title: 'SAVER10', desc: '10% off on AC/Sleeper routes', terms: 'Max ₹150 off, all days' },
  { title: 'WEEKEND15', desc: '15% off weekend getaways', terms: 'Max ₹200 off' },
  { title: 'EARLYBIRD', desc: 'Save ₹100 on bookings 7+ days out', terms: 'All operators' }
];

const OffersPage = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      addToast(`${code} copied`, 'success');
    } catch {
      addToast('Unable to copy code', 'error');
    }
  };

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
        <header className="flex items-center gap-3">
          <Gift className="h-10 w-10 text-[#D84E55]" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#D84E55]">Offers</p>
            <h1 className="text-3xl font-bold text-gray-900">Save more on every trip</h1>
            <p className="text-gray-600 text-sm">Apply these codes during seat confirmation to unlock savings.</p>
          </div>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {offers.map((offer) => (
            <div key={offer.title} className="card p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#D84E55] font-semibold">
                <BadgePercent className="h-5 w-5" />
                <span>{offer.title}</span>
              </div>
              <p className="text-base font-semibold text-gray-900">{offer.desc}</p>
              <p className="text-sm text-gray-600">{offer.terms}</p>
              <button
                onClick={() => copyCode(offer.title)}
                className="w-fit rounded-full border border-[#D84E55] px-3 py-1 text-xs font-semibold text-[#D84E55]"
              >
                Copy Code
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default OffersPage;
