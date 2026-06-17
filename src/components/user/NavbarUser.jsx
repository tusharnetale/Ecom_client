// components/user/UserNavbar.jsx

import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const UserNavbar = () => {
  const navigate = useNavigate();

  const { user, wishlist } = useSelector((state) => state.user);
  const { items } = useSelector((state) => state.cart);

  const cartCount = items?.length || 0;
  const wishlistCount = wishlist?.length || 0;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/user/login");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-blue-600">
          E-Commerce
        </h1>
      </div>

      {/* Center */}
      <div className="flex gap-6 font-medium">
        <Link to="/home" className="hover:text-blue-500">
          Home
        </Link>

        <Link to="/wishlist" className="hover:text-pink-500">
          ❤️ Wishlist ({wishlistCount})
        </Link>

        <Link to="/cart" className="hover:text-green-500">
          🛒 Cart ({cartCount})
        </Link>

        <Link to="/orders" className="hover:text-yellow-500">
          📦 Orders
        </Link>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <p className="font-semibold text-gray-700">
          Hello, {user?.name || "User"}
        </p>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default UserNavbar;