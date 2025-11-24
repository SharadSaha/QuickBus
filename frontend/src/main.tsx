import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import SeatSelection from './pages/SeatSelection';
import BookingConfirmation from './pages/BookingConfirmation';
import RoutesPage from './pages/RoutesPage';
import OffersPage from './pages/OffersPage';
import SupportPage from './pages/SupportPage';
import Login from './pages/Login';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile';
import './index.css';
import { SearchProvider } from './context/SearchContext';
import { BookingProvider } from './context/BookingContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

const root = document.getElementById('root') as HTMLElement;

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <SearchProvider>
            <BookingProvider>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/search-results" element={<SearchResults />} />
                <Route path="/seat-selection/:busId" element={<SeatSelection />} />
                <Route path="/booking-confirmation" element={<BookingConfirmation />} />
                <Route path="/routes" element={<RoutesPage />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </BookingProvider>
          </SearchProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>
);
