import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  PlusSquare,
  Package,
  Users,
  ShoppingCart,
  ShoppingBag,
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const menu = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Add Product",
      path: "/admin/add-product",
      icon: <PlusSquare size={20} />,
    },
    {
      name: "Manage Products",
      path: "/admin/products",
      icon: <Package size={20} />,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: <Users size={20} />,
    },
    // {
    //   name: "Orders",
    //   path: "/admin/orders",
    //   icon: <ShoppingCart size={20} />,
    // },
  ];

  return (
    <div className="w-72 min-h-screen bg-[#111827] text-white px-6 py-8 shadow-xl">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-orange-500 p-3 rounded-2xl">
          <ShoppingBag size={24} className="text-white" />
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            Admin Panel
          </h2>
          <p className="text-sm text-gray-400">
            E-Commerce Store
          </p>
        </div>
      </div>

      {/* Menu */}
      <div className="flex flex-col gap-3">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-4 rounded-2xl font-medium transition-all duration-300 ${
              location.pathname === item.path
                ? "bg-orange-500 text-white shadow-lg"
                : "text-gray-300 hover:bg-gray-800 hover:text-white"
            }`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </div>

      
    </div>
  );
};

export default Sidebar;