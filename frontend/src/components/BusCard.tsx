import { Clock3, Star, Ticket, Train } from 'lucide-react';
import { Bus } from '../types/bus';

interface Props {
  bus: Bus;
  onViewSeats: (busId: string) => void;
}

const BusCard = ({ bus, onViewSeats }: Props) => (
  <div className="card p-5 space-y-4">
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D84E55]/10 text-[#D84E55]">
          <Train />
        </div>
        <div>
          <p className="text-lg font-semibold">{bus.name}</p>
          <p className="text-sm text-gray-500">{bus.type}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-6 text-sm text-gray-700">
        <div>
          <p className="font-semibold text-gray-900">{bus.departureTime}</p>
          <p className="text-xs text-gray-500">Departure</p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">{bus.arrivalTime}</p>
          <p className="text-xs text-gray-500">Arrival</p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">{bus.duration}</p>
          <p className="text-xs text-gray-500">Duration</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-[#D84E55] font-semibold">
          <Ticket size={18} />
          ₹{bus.price}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock3 size={18} />
          {bus.seatAvailability} seats
        </div>
        <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-600">
          <Star size={16} /> {bus.rating}
        </div>
        <button
          onClick={() => onViewSeats(bus._id)}
          className="btn-primary rounded-xl px-4 py-2 text-sm font-semibold shadow-sm"
        >
          View Seats
        </button>
      </div>
    </div>
  </div>
);

export default BusCard;
