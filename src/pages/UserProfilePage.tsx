import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect, type JSX } from "react";
import {
  LogOut,
  User as UserIcon,
  Mail,
  Shield,
  KeyRound,
  Save,
} from "lucide-react";
import type { User } from "../types";
import { StatusEnum } from "../types";
import { getUserById } from "../api/userApi";

export default function UserProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Fetch user details
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const data = await getUserById(Number(id));
        setUser(data);
      } catch (err: any) {
        setError("Failed to load user details");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUser();
  }, [id]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password reset successful!");
    setPassword("");
    setConfirmPassword("");
  };

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-screen w-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
        Loading user details...
      </div>
    );
  }

  const badgeColors: Record<string, string> = {
    [StatusEnum.ACTIVE]:
      "bg-green-500 text-green-700 dark:bg-green-700 dark:text-white",
    [StatusEnum.INACTIVE]:
      "bg-gray-500 text-gray-700 dark:bg-gray-700 dark:text-white",
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <UserIcon className="w-8 h-8 text-red-600" />
                User Profile
              </h2>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>

            {/* Profile Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProfileField
                icon={<UserIcon />}
                label="Name"
                value={user.name}
              />
              <ProfileField
                icon={<Shield />}
                label="Username"
                value={user.username}
              />
              <ProfileField icon={<Mail />} label="Email" value={user.email} />
              <ProfileField
                icon={<Shield />}
                label="Status"
                value={user.status}
                badgeClass={badgeColors[user.status]}
              />
            </div>

            {/* Reset Password Form */}
            <div className="mt-10 border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                <KeyRound className="w-6 h-6 text-blue-500" />
                Reset Password
              </h3>
              <form
                onSubmit={handlePasswordReset}
                className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="password"
                  placeholder="New Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="p-3 border border-gray-300 rounded-md bg-white text-gray-900 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition w-full"
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="p-3 border border-gray-300 rounded-md bg-white text-gray-900 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition w-full"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition p-3 font-semibold">
                  <Save className="w-5 h-5" />
                  Save Changes
                </button>
              </form>
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-lg">
                {error}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

// Subcomponent for profile fields
const ProfileField = ({
  icon,
  label,
  value,
  badgeClass,
}: {
  icon: JSX.Element;
  label: string;
  value: string;
  badgeClass?: string;
}) => (
  <div className="flex flex-col bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-sm">
    <div className="flex items-center gap-2 mb-2">
      <div className="text-gray-500 dark:text-gray-300">{icon}</div>
      <span className="font-medium text-gray-600 dark:text-gray-300">
        {label}
      </span>
    </div>
    {badgeClass ? (
      <span
        className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${badgeClass}`}>
        {value}
      </span>
    ) : (
      <p className="text-gray-900 dark:text-white">{value}</p>
    )}
  </div>
);
