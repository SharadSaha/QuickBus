import { BusFront } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-red-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D84E55] text-white shadow-card">
            <BusFront />
          </div>
          <div>
            <p className="text-lg font-semibold text-[#D84E55] leading-tight">QuickBus</p>
            <p className="text-xs text-gray-500 -mt-1">Express</p>
          </div>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <NavLink to="/routes" className="hover:text-[#D84E55]">
            Routes
          </NavLink>
          <NavLink to="/offers" className="hover:text-[#D84E55]">
            Offers
          </NavLink>
          <NavLink to="/support" className="hover:text-[#D84E55]">
            Support
          </NavLink>
          <NavLink to="/bookings" className="hover:text-[#D84E55]">
            Bookings
          </NavLink>
          {user ? (
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/profile')} className="text-sm font-semibold text-[#D84E55]">
                Hi, {user.name}
              </button>
              <button
                onClick={() => {
                  logout();
                  addToast('Logged out', 'info');
                }}
                className="rounded-full border border-[#D84E55] px-3 py-1 text-xs font-semibold text-[#D84E55] hover:bg-[#D84E55]/10"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-[#D84E55] px-4 py-2 text-white shadow-card transition hover:bg-[#c0434a]"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
