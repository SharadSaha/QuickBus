import { Seat } from '../types/bus';

interface Props {
  label: string;
  seats: Seat[];
  selected: string[];
  onToggle: (seat: Seat) => void;
}

const SeatGrid = ({ label, seats, selected, onToggle }: Props) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold text-gray-700">{label}</p>
      <div className="flex items-center gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="h-3 w-5 rounded-sm border border-gray-300 bg-white" />
          Available
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-5 rounded-sm border border-gray-300 bg-gray-300" />
          Booked
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-5 rounded-sm border border-[#D84E55] bg-[#D84E55]/20" />
          Selected
        </span>
      </div>
    </div>
    <div className="grid grid-cols-4 gap-3 md:grid-cols-6">
      {seats.map((seat) => {
        const isBooked = !seat.available;
        const isSelected = selected.includes(seat.number);
        return (
          <button
            key={seat.number}
            onClick={() => !isBooked && onToggle(seat)}
            disabled={isBooked}
            className={`flex h-12 items-center justify-center rounded-lg border text-sm font-semibold transition ${
              isBooked
                ? 'cursor-not-allowed border-gray-300 bg-gray-200 text-gray-500'
                : isSelected
                  ? 'border-[#D84E55] bg-[#D84E55]/15 text-[#D84E55]'
                  : 'border-gray-200 bg-white hover:border-[#D84E55]'
            }`}
          >
            {seat.number}
          </button>
        );
      })}
    </div>
  </div>
);

export default SeatGrid;
