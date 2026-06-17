
import { useDispatch } from "react-redux";
import { loginUser } from "../../redux/slices/userSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import toast from "react-hot-toast";

const UserLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    // Validation
    if (!data.email || !data.password) {
      toast.error("Please fill all fields");
      return;
    }

    const res = await dispatch(loginUser(data));

    if (res.payload?.token) {
      toast.success("Login Successful 🎉");
      navigate("/home");
    } else {
      toast.error(
        res.payload?.message || "Invalid Email or Password"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-2">

        {/* LEFT SIDE - LOGIN FORM */}
        <div className="p-8 md:p-14 flex flex-col justify-center">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-orange-500 p-3 rounded-xl">
              <ShoppingBag className="text-white" size={24} />
            </div>

            <h1 className="text-2xl font-bold text-gray-800">
              E-Commerce
            </h1>
          </div>

          {/* Heading */}
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Welcome Back 👋
          </h2>

          <p className="text-gray-500 mb-8">
            Login to continue shopping and manage your orders easily.
          </p>

          {/* Email */}
          <div className="mb-5">
            <label className="text-sm font-medium text-gray-600 mb-2 block">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={data.email}
                onChange={(e) =>
                  setData({
                    ...data,
                    email: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="text-sm font-medium text-gray-600 mb-2 block">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="password"
                placeholder="Enter your password"
                value={data.password}
                onChange={(e) =>
                  setData({
                    ...data,
                    password: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl transition duration-300 flex items-center justify-center gap-2"
          >
            Login Now
            <ArrowRight size={18} />
          </button>

          {/* Register */}
          <p className="text-center text-gray-500 mt-6">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/user/register")}
              className="text-orange-500 font-semibold cursor-pointer hover:underline"
            >
              Register Here
            </span>
          </p>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="hidden lg:block relative bg-gray-100">
          <img
            src="https://static.vecteezy.com/system/resources/previews/062/473/367/non_2x/male-user-logging-into-e-commerce-app-via-smartphone-cart-full-of-products-great-for-user-onboarding-design-app-login-screens-secure-shopping-interface-visuals-vector.jpg"
            alt="User Login"
            className="w-full h-full object-cover"
          />

          {/* Overlay Card */}
          <div className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg max-w-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Smart Shopping Experience
            </h3>

            <p className="text-gray-600">
              Login and explore premium products with fast checkout,
              wishlist, orders and secure shopping.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserLogin;