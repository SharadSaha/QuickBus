import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SeatGrid from '../components/SeatGrid';
import { createBooking, fetchBus, fetchBusSeatLayout } from '../lib/api';
import { Seat, SeatLayout, Bus } from '../types/bus';
import { useBooking } from '../hooks/useBooking';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSearch } from '../hooks/useSearch';

const SeatSelection = () => {
  const { busId } = useParams<{ busId: string }>();
  const navigate = useNavigate();
  const { selectedSeats, setSelectedSeats, passengerInfo, setPassengerInfo, setBooking } = useBooking();
  const { user } = useAuth();
  const { addToast } = useToast();
  const { params } = useSearch();
  const [bus, setBus] = useState<Bus | null>(null);
  const [layout, setLayout] = useState<SeatLayout | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ seats?: string; name?: string }>({});
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState<string | null>(null);
  const [discountPreview, setDiscountPreview] = useState(0);

  useEffect(() => {
    const load = async () => {
      if (!busId) return;
      setLoading(true);
      try {
        const [busRes, layoutRes] = await Promise.all([fetchBus(busId), fetchBusSeatLayout(busId)]);
        setBus(busRes);
        setLayout(layoutRes);
      } catch (err) {
        console.error(err);
        setError('Unable to load seats. Try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [busId]);

  const toggleSeat = (seat: Seat) => {
    if (selectedSeats.includes(seat.number)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat.number));
    } else if (selectedSeats.length < 6) {
      setSelectedSeats([...selectedSeats, seat.number]);
    } else {
      setError('You can select up to 6 seats.');
      setTimeout(() => setError(null), 2000);
    }
  };

  const totalFare = useMemo(() => {
    if (!bus) return 0;
    const defaultPrice = bus.price;
    if (!layout) return selectedSeats.length * defaultPrice;
    const allSeats: Seat[] = [...layout.lowerDeck, ...(layout.upperDeck || [])];
    return selectedSeats.reduce((sum, seatNo) => {
      const match = allSeats.find((s) => s.number === seatNo);
      return sum + (match?.fare || defaultPrice);
    }, 0);
  }, [selectedSeats, layout, bus]);

  const computeDiscount = (code: string): { ok: boolean; amount: number; message?: string } => {
    const travelDate = params.date ? new Date(params.date) : null;
    const isWeekend = travelDate ? [0, 6].includes(travelDate.getDay()) : false;
    const daysAway =
      travelDate && !Number.isNaN(travelDate.getTime())
        ? Math.ceil((travelDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
        : 0;

    if (code === 'WELCOME50') {
      return { ok: true, amount: Math.min(50, totalFare) };
    }
    if (code === 'SAVER10') {
      if (bus?.type === 'AC' || bus?.type === 'Sleeper') {
        return { ok: true, amount: Math.min(totalFare * 0.1, 150) };
      }
      return { ok: false, amount: 0, message: 'SAVER10 is valid on AC/Sleeper buses only.' };
    }
    if (code === 'WEEKEND15') {
      if (isWeekend) {
        return { ok: true, amount: Math.min(totalFare * 0.15, 200) };
      }
      return { ok: false, amount: 0, message: 'WEEKEND15 is valid for weekend travel.' };
    }
    if (code === 'EARLYBIRD') {
      if (daysAway >= 7) {
        return { ok: true, amount: Math.min(100, totalFare) };
      }
      return { ok: false, amount: 0, message: 'EARLYBIRD needs 7+ days advance booking.' };
    }
    return { ok: false, amount: 0, message: 'Invalid coupon code' };
  };

  const applyCoupon = () => {
    if (!couponCode.trim()) return;
    const code = couponCode.trim().toUpperCase();
    const result = computeDiscount(code);
    if (!result.ok) {
      setError(result.message || 'Invalid coupon');
      return;
    }
    setCouponApplied(code);
    setDiscountPreview(result.amount);
    addToast(`${code} applied`, 'success');
  };

  useEffect(() => {
    if (couponApplied) {
      const result = computeDiscount(couponApplied);
      if (result.ok) {
        setDiscountPreview(result.amount);
      }
    }
  }, [couponApplied, totalFare, bus?.type, params.date]);

  const confirmBooking = async () => {
    if (!busId || !bus) return;
    if (!user) {
      setError('Please sign in before booking.');
      navigate('/login', { state: { from: `/seat-selection/${busId}` } });
      return;
    }
    const errors: { seats?: string; name?: string } = {};
    if (!passengerInfo.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!selectedSeats.length) {
      errors.seats = 'Select at least one seat';
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    setSubmitting(true);
    try {
      const booking = await createBooking({
        busId,
        seats: selectedSeats,
        userInfo: passengerInfo,
        amount: Math.max(totalFare - discountPreview, 0),
        userEmail: user.email,
        couponCode: couponApplied || undefined,
        travelDate: params.date
      });
      setBooking(booking);
      addToast('Booking confirmed', 'success');
      navigate('/booking-confirmation');
    } catch (err: any) {
      console.error(err);
      const msg = err?.response?.data?.message || 'Booking failed. Please retry.';
      setError(msg);
      addToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="mx-auto max-w-5xl px-4 py-8">
          <div className="card h-80 animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="mx-auto max-w-5xl px-4 py-8 text-red-500">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:border-[#D84E55] hover:text-[#D84E55]"
        >
          ← Back
        </button>
        {bus && (
          <div className="card p-5 flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold">{bus.name}</p>
              <p className="text-sm text-gray-500">
                {bus.from} → {bus.to}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Departure</p>
              <p className="font-semibold text-gray-900">{bus.departureTime}</p>
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <div className="card p-5 md:col-span-2 space-y-6">
            {layout?.lowerDeck && (
              <SeatGrid label="Lower Deck" seats={layout.lowerDeck} selected={selectedSeats} onToggle={toggleSeat} />
            )}
            {layout?.upperDeck && layout.upperDeck.length > 0 && (
              <SeatGrid label="Upper Deck" seats={layout.upperDeck} selected={selectedSeats} onToggle={toggleSeat} />
            )}
            {fieldErrors.seats && <p className="text-sm text-red-500">{fieldErrors.seats}</p>}
          </div>
          <div className="card p-5 space-y-4">
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Passenger Details</p>
              <div className="space-y-3">
                <input
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-[#D84E55] focus:outline-none"
                  placeholder="Full name"
                  value={passengerInfo.name}
                  onChange={(e) => setPassengerInfo({ ...passengerInfo, name: e.target.value })}
                />
                {fieldErrors.name && <p className="text-xs text-red-500">{fieldErrors.name}</p>}
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={1}
                    className="rounded-lg border border-gray-200 px-3 py-2 focus:border-[#D84E55] focus:outline-none"
                    placeholder="Age"
                    value={passengerInfo.age}
                    onChange={(e) => setPassengerInfo({ ...passengerInfo, age: Number(e.target.value) })}
                  />
                  <select
                    className="rounded-lg border border-gray-200 px-3 py-2 focus:border-[#D84E55] focus:outline-none"
                    value={passengerInfo.gender}
                    onChange={(e) =>
                      setPassengerInfo({
                        ...passengerInfo,
                        gender: e.target.value as typeof passengerInfo.gender
                      })
                    }
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <p className="text-gray-600">Seats selected</p>
                <p className="font-semibold text-gray-900">{selectedSeats.join(', ') || 'None'}</p>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <p className="text-gray-600">Subtotal</p>
                <p className="font-semibold text-gray-900">₹{totalFare}</p>
              </div>
              {couponApplied && (
                <div className="mt-1 flex items-center justify-between text-sm text-emerald-600">
                  <p>Coupon ({couponApplied})</p>
                  <p>-₹{discountPreview}</p>
                </div>
              )}
              <div className="mt-2 flex items-center justify-between text-sm">
                <p className="text-gray-600">Total</p>
                <p className="text-lg font-bold text-[#D84E55]">₹{Math.max(totalFare - discountPreview, 0)}</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-700">Apply coupon</p>
              <div className="flex gap-2">
                <input
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-[#D84E55] focus:outline-none"
                  placeholder="Enter code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="rounded-lg border border-[#D84E55] px-3 py-2 text-sm font-semibold text-[#D84E55]"
                >
                  Apply
                </button>
              </div>
            </div>
            <button
              onClick={confirmBooking}
              disabled={submitting}
              className="btn-primary w-full rounded-xl px-4 py-3 text-sm font-semibold shadow-sm disabled:opacity-70"
            >
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SeatSelection;
