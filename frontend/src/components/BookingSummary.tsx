import { PassengerInfo } from '../types/booking';

interface Props {
  busName: string;
  route: string;
  date: string;
  seats: string[];
  fare: number;
  passenger: PassengerInfo;
}

const BookingSummary = ({ busName, route, date, seats, fare, passenger }: Props) => (
  <div className="card p-6 space-y-3">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-lg font-semibold">{busName}</p>
        <p className="text-sm text-gray-500">{route}</p>
      </div>
      <p className="rounded-full bg-[#D84E55]/10 px-3 py-1 text-sm font-semibold text-[#D84E55]">Confirmed</p>
    </div>
    <div className="grid gap-3 text-sm text-gray-700 md:grid-cols-2">
      <p>
        <span className="font-semibold text-gray-900">Date:</span> {date}
      </p>
      <p>
        <span className="font-semibold text-gray-900">Seats:</span> {seats.join(', ')}
      </p>
      <p>
        <span className="font-semibold text-gray-900">Passenger:</span> {passenger.name} ({passenger.gender},{' '}
        {passenger.age})
      </p>
      <p>
        <span className="font-semibold text-gray-900">Total Fare:</span> ₹{fare}
      </p>
    </div>
  </div>
);

export default BookingSummary;
