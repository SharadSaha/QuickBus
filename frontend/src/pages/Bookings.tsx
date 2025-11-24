import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { fetchBookings } from '../lib/api';
import { Booking } from '../types/booking';
import BookingSummary from '../components/BookingSummary';
import { useToast } from '../context/ToastContext';

const Bookings = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const data = await fetchBookings(user.email);
        setBookings(data);
      } catch (err) {
        console.error(err);
        setError('Unable to load bookings.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
          <div className="card p-6 space-y-3">
            <h1 className="text-2xl font-bold text-gray-900">Bookings</h1>
            <p className="text-sm text-gray-600">Please sign in to view your bookings.</p>
            <button
              onClick={() => navigate('/login', { state: { from: '/bookings' } })}
              className="btn-primary w-fit rounded-lg px-4 py-2 text-sm font-semibold"
            >
              Sign in
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:border-[#D84E55] hover:text-[#D84E55]"
        >
          ← Back
        </button>
        <header className="space-y-1">
          <p className="text-sm text-gray-500">Signed in as {user.email}</p>
          <h1 className="text-3xl font-bold text-gray-900">Your bookings</h1>
        </header>
        {loading && <div className="card h-24 animate-pulse" />}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && bookings.length === 0 && <p className="text-gray-500">No bookings yet.</p>}
        <div className="space-y-4">
          {bookings.map((b) => {
            const downloadTicket = () => {
              const lines = [
                'QuickBus Ticket',
                `Booking ID: ${b.bookingId}`,
                `Bus: ${b.bus?.name}`,
                `Route: ${b.bus?.from} -> ${b.bus?.to}`,
                `Departure: ${b.travelDate || b.bus?.departureTime}`,
                `Seats: ${b.seats.join(', ')}`,
                `Passenger: ${b.userInfo.name} (${b.userInfo.gender}, ${b.userInfo.age})`,
                `Fare: ₹${b.amount}${b.couponCode ? ` (Coupon: ${b.couponCode})` : ''}`
              ];
              const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `ticket-${b.bookingId}.txt`;
              a.click();
              URL.revokeObjectURL(url);
              addToast('Ticket downloaded', 'success');
            };
            return (
              <div key={b.bookingId} className="space-y-2">
                <BookingSummary
                  busName={b.bus?.name || 'N/A'}
                  route={`${b.bus?.from || 'N/A'} → ${b.bus?.to || 'N/A'}`}
                  date={b.travelDate || b.bus?.departureTime || 'Not set'}
                  seats={b.seats}
                  fare={b.amount}
                  passenger={b.userInfo}
                />
                <button
                  onClick={downloadTicket}
                  className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:border-[#D84E55] hover:text-[#D84E55]"
                >
                  Download Ticket
                </button>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Bookings;
