import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-10">
          <div className="card p-6 space-y-3">
            <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
            <p className="text-sm text-gray-600">Please sign in to view your profile.</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 space-y-4">
        <div className="card p-6 space-y-3">
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          <p className="text-sm text-gray-500">Signed in as</p>
          <div className="text-lg font-semibold text-gray-900">{user.name}</div>
          <div className="text-sm text-gray-700">{user.email}</div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={logout}
              className="rounded-lg border border-[#D84E55] px-4 py-2 text-sm font-semibold text-[#D84E55] hover:bg-[#D84E55]/10"
            >
              Logout
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
