import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Bell,
  Search,
  UserCircle,
} from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="bg-white border-b border-gray-100 shadow-sm px-6 md:px-8 py-4 flex items-center justify-between">
      {/* Left Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Welcome back, manage your store efficiently
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Search Box */}
        <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-2 text-sm"
          />
        </div>

        {/* Notification */}
        <button className="w-11 h-11 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
          <Bell size={20} className="text-gray-700" />
        </button>

        {/* Profile */}
        <div className="hidden sm:flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-xl">
          <UserCircle size={28} className="text-gray-700" />
          <div>
            <p className="text-sm font-semibold text-gray-800">
              Admin
            </p>
            <p className="text-xs text-gray-500">
              Store Manager
            </p>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition shadow-sm"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;