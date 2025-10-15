import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "../types";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

interface NavbarProps {
  user?: User;
}

export default function Navbar({ user }: NavbarProps) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav  className="flex items-center justify-between px-6 py-2 bg-gray-900 text-gray-200 shadow-lg z-10 relative">
      {/* Brand */}
      {/* Brand */}
      <div className="flex items-center justify-center p-6">
        <span
          className="
          text-3xl
          font-extrabold
          text-red-600
          tracking-wider
          drop-shadow-md
          bg-clip-text
          text-transparent
          bg-gradient-to-r from-red-500 to-red-700
        ">
          SpinWheel Admin
        </span>
      </div>

      {/* User Dropdown */}
      {user && (
        <div className="relative">
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-all">
            <img
              src={user.avatarUrl || "/default-avatar.png"}
              alt="avatar"
              className="w-8 h-8 rounded-full border-2 border-gray-700"
            />
            <span>{user.name}</span>
            <ChevronDownIcon className="w-4 h-4 transition-transform duration-200" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50">
              <Link
                to="/profile"
                className="block px-4 py-2 text-gray-200 hover:bg-red-600 hover:text-white rounded-md"
                onClick={() => setDropdownOpen(false)}>
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-gray-200 hover:bg-red-600 hover:text-white rounded-md">
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
