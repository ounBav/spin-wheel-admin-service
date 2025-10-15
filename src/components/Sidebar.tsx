import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  UserIcon,
  GiftIcon,
  Cog6ToothIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import logo from '../assets/logo.svg';

export default function Sidebar() {
  const links = [
    { name: "Dashboard", icon: HomeIcon, path: "/" },
    { name: "Users", icon: UserIcon, path: "/users" },
    { name: "Roles", icon: ShieldCheckIcon, path: "/roles" },
    { name: "Prizes", icon: GiftIcon, path: "/prizes" },
    { name: "Configuration", icon: Cog6ToothIcon, path: "/configuration" },
    { name: "Appearances", icon: Cog6ToothIcon, path: "/appearances" },
  ];

  return (
    <aside className="w-64 h-screen bg-gray-900 text-gray-200 flex flex-col shadow-xl">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700 flex items-center justify-center bg-gray-900">
        <img src={logo} alt="SpinWheel Logo" className="w-25 h-25 mr-2" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6">
        <ul className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 px-6 py-3 rounded-lg transition-all duration-200
                     hover:bg-red-600 hover:text-white
                     ${
                       isActive
                         ? "bg-red-500 text-white font-semibold shadow-md"
                         : "text-gray-300"
                     }`
                  }>
                  <Icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                  <span className="truncate">{link.name}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer / Version */}
      <div className="p-6 text-gray-400 text-sm border-t border-gray-700">
        v1.0.0
      </div>
    </aside>
  );
}
