import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import BookingSummary from '../components/BookingSummary';
import { useBooking } from '../hooks/useBooking';
import { useToast } from '../context/ToastContext';

const BookingConfirmation = () => {
  const { booking } = useBooking();
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    if (!booking) navigate('/');
  }, [booking, navigate]);

  if (!booking) return null;

  const downloadTicket = () => {
    const lines = [
      'QuickBus Ticket',
      `Booking ID: ${booking.bookingId}`,
      `Bus: ${booking.bus.name}`,
      `Route: ${booking.bus.from} -> ${booking.bus.to}`,
      `Departure: ${booking.travelDate || booking.bus.departureTime}`,
      `Seats: ${booking.seats.join(', ')}`,
      `Passenger: ${booking.userInfo.name} (${booking.userInfo.gender}, ${booking.userInfo.age})`,
      `Fare: ₹${booking.amount}${booking.couponCode ? ` (Coupon: ${booking.couponCode})` : ''}`
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${booking.bookingId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Ticket downloaded', 'success');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 space-y-6">
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:border-[#D84E55] hover:text-[#D84E55]"
        >
          ← Back
        </button>
        <div className="card p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Booking ID</p>
            <p className="text-xl font-bold text-gray-900">{booking.bookingId}</p>
          </div>
          <div className="space-x-3">
            <button
              onClick={downloadTicket}
              className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700"
            >
              Download Ticket
            </button>
            <button
              onClick={() => navigate('/')}
              className="btn-primary rounded-xl px-4 py-2 text-sm font-semibold shadow-sm"
            >
              Back to Home
            </button>
          </div>
        </div>
        <BookingSummary
          busName={booking.bus.name}
          route={`${booking.bus.from} → ${booking.bus.to}`}
          date={booking.travelDate || booking.bus.departureTime}
          seats={booking.seats}
          fare={booking.amount}
          passenger={booking.userInfo}
        />
      </main>
    </div>
  );
};

export default BookingConfirmation;
