import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SearchBox from '../components/SearchBox';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <section className="hero-gradient pb-20 pt-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 text-center">
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#D84E55]">QuickBus Express</p>
            <h1 className="text-4xl font-bold text-gray-900 md:text-5xl py-2 pb-4">
              Book bus tickets with speed, comfort, and confidence.
            </h1>
            <p className="text-lg text-gray-600">
              Discover curated routes, trusted operators, and a smooth seat selection experience powered by QuickBus.
            </p>
          </div>
          <SearchBox />
          <div className="grid gap-4 md:grid-cols-3">
            {['Trusted Operators', 'Instant Seat Lock', 'Live Support'].map((item) => (
              <div key={item} className="card p-4 text-left">
                <p className="text-sm font-semibold text-[#D84E55]">{item}</p>
                <p className="text-sm text-gray-600">
                  Seamless experience with strong reliability, transparent fares, and quick confirmations.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <footer className="mt-auto bg-white border-t border-red-100">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-[#D84E55]">QuickBus Express</p>
            <p className="text-sm text-gray-600">Curated routes, instant seat lock, and smooth journeys.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="rounded-full bg-[#D84E55]/10 px-3 py-1">20 cities</span>
            <span className="rounded-full bg-[#D84E55]/10 px-3 py-1">Real-time seat status</span>
            <span className="rounded-full bg-[#D84E55]/10 px-3 py-1">Secure checkout</span>
          </div>
          <div className="text-xs text-gray-500">© {new Date().getFullYear()} QuickBus Express</div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
