import { Headphones, Mail, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const faqs = [
  { q: 'Can I change seats after booking?', a: 'Seat changes need a new booking. Cancel and rebook if seats are available.' },
  { q: 'How do refunds work?', a: 'Refunds follow operator policies. Amount is credited to original payment mode within 5-7 business days.' },
  { q: 'What if my payment fails?', a: 'If debited, it auto-refunds in 5-7 days. Retry booking with a stable connection.' },
  { q: 'Do I need to print the ticket?', a: 'A digital ticket and ID proof are accepted by most operators.' }
];

const SupportPage = () => {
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
        <header className="flex items-center gap-3">
          <Headphones className="h-10 w-10 text-[#D84E55]" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#D84E55]">Support</p>
            <h1 className="text-3xl font-bold text-gray-900">We’re here to help</h1>
            <p className="text-gray-600 text-sm">Quick answers and direct channels to reach our support team.</p>
          </div>
        </header>
        <section className="grid gap-4 md:grid-cols-3">
          <div className="card p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#D84E55] font-semibold">
              <MessageSquare className="h-5 w-5" /> Live chat
            </div>
            <p className="text-sm text-gray-700">Chat with us 8am–11pm IST for booking and payment help.</p>
          </div>
          <div className="card p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#D84E55] font-semibold">
              <Mail className="h-5 w-5" /> Email
            </div>
            <p className="text-sm text-gray-700">support@redbus-lite.com</p>
            <p className="text-xs text-gray-500">We respond within 24 hours.</p>
          </div>
          <div className="card p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#D84E55] font-semibold">
              <Headphones className="h-5 w-5" /> Priority line
            </div>
            <p className="text-sm text-gray-700">For urgent travel issues, call +91 98765 43210.</p>
          </div>
        </section>
        <section className="space-y-3">
          <p className="text-sm font-semibold text-gray-700">FAQs</p>
          <div className="space-y-3">
            {faqs.map((item) => (
              <div key={item.q} className="card p-4 space-y-1">
                <p className="font-semibold text-gray-900">{item.q}</p>
                <p className="text-sm text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default SupportPage;
