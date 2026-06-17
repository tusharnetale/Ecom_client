import { useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Home,
  Heart,
  Tag,
  ArrowRight,
  ShieldCheck,
  Users,
  Package,
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-6 md:px-12 py-6">
      {/* NAVBAR */}
      <nav className="bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2 rounded-xl">
            <ShoppingBag className="text-white" size={22} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">
            E-Commerce
          </h1>
        </div>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          {/* <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
            <Home size={18} />
            Home
          </div> */}

          {/* <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
            <Package size={18} />
            Products
          </div> */}

          {/* <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
            <Tag size={18} />
            Pricing
          </div> */}

          {/* <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
            <Heart size={18} />
            Wishlist
          </div> */}
        </div>

        {/* Button */}
        <button
          onClick={() => navigate("/user/login")}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition"
        >
          Get Started
          <ArrowRight size={18} />
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="grid lg:grid-cols-2 gap-10 items-center mt-12">
        {/* LEFT CONTENT */}
        <div>
          <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
            #1 E-Commerce Platform
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mt-6 leading-tight">
            Investigate <br />
            Buy & Repeat
          </h1>

          <p className="text-gray-500 text-lg mt-6 max-w-lg">
            The best e-commerce platform to grow your business
            and increase your sales with a modern shopping
            experience.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center gap-6 mt-8">
            <button
              onClick={() => navigate("/user/register")}
              className="bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-900 transition"
            >
              Start Free Trial
            </button>

            <div>
              <h2 className="text-3xl font-bold">$07.00</h2>
              <p className="text-gray-500">Per Month</p>
            </div>
          </div>

          {/* LOGIN BUTTONS */}
          <div className="flex gap-4 mt-8 flex-wrap">
            <button
              onClick={() => navigate("/user/login")}
              className="bg-white border px-6 py-3 rounded-xl font-semibold hover:shadow-md"
            >
              User Login
            </button>

            <button
              onClick={() => navigate("/user/register")}
              className="bg-yellow-400 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300"
            >
              Register
            </button>

            <button
              onClick={() => navigate("/login")}
              className="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black"
            >
              Admin Login
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative">
          {/* MAIN IMAGE */}
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="hero"
              className="w-full h-125 object-cover"
            />
          </div>

          {/* FLOATING PRODUCT CARD */}
          <div className="absolute -left-10 top-10 bg-white p-5 rounded-2xl shadow-xl w-55">
            <p className="text-sm text-orange-500 font-semibold">
              Nike Zoom Overpower
            </p>

            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              alt="shoe"
              className="w-full h-32 object-cover rounded-xl my-3"
            />

            <h3 className="text-2xl font-bold">$55.00</h3>
          </div>
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="grid md:grid-cols-3 gap-6 mt-16">
        {/* CARD 1 */}
        <div className="bg-black text-white rounded-3xl p-8">
          <ShieldCheck size={34} className="mb-4" />

          <h2 className="text-2xl font-bold mb-3">
            One-click express checkout
          </h2>

          <p className="text-gray-300">
            Store your shipping and payment information for
            easy one-click ordering in the future.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <Users size={34} className="text-orange-500 mb-4" />

          <h2 className="text-5xl font-bold">
            2.5K+
          </h2>

          <p className="text-gray-500 mt-2">
            Our Daily Users
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <Package size={34} className="text-orange-500 mb-4" />

          <p className="text-gray-600 leading-7">
            Our platform is a reliable partner for businesses
            and the inspiration behind growing entrepreneurs.
          </p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;