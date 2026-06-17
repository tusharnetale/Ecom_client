import { useDispatch } from "react-redux";
import { registerUser } from "../../redux/slices/userSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  User,
  Mail,
  Lock,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = () => {
    dispatch(registerUser(data));
    toast.success("Account created successfully", {
        autoClose: 2000,
      });
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* LEFT SIDE - FORM */}
        <div className="p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-orange-500 p-3 rounded-xl">
              <ShoppingBag className="text-white" size={22} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">
              E-Commerce
            </h1>
          </div>

          <h2 className="text-4xl font-bold text-gray-900">
            Register
          </h2>

          <p className="text-gray-500 mt-2">
            Create your new account to continue shopping
          </p>

          {/* FORM */}
          <div className="space-y-5 mt-8">

            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Full Name
              </label>
              <div className="mt-2 flex items-center border rounded-xl px-4 py-3 bg-gray-50">
                <User className="text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full bg-transparent outline-none ml-3"
                  onChange={(e) =>
                    setData({ ...data, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="mt-2 flex items-center border rounded-xl px-4 py-3 bg-gray-50">
                <Mail className="text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent outline-none ml-3"
                  onChange={(e) =>
                    setData({ ...data, email: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-2 flex items-center border rounded-xl px-4 py-3 bg-gray-50">
                <Lock className="text-gray-400" size={20} />
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full bg-transparent outline-none ml-3"
                  onChange={(e) =>
                    setData({ ...data, password: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Register Button */}
            <button
              onClick={handleRegister}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
            >
              Create Account
              <ArrowRight size={18} />
            </button>

            {/* Login Link */}
            <p className="text-center text-gray-500">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/user/login")}
                className="text-orange-500 font-semibold cursor-pointer"
              >
                Login Now
              </span>
            </p>
          </div>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="hidden lg:flex items-center justify-center bg-[#fff8f3] p-10">
          <div className="text-center">
            <img
              src="https://img.magnific.com/free-vector/sign-page-abstract-concept-illustration-enter-application-mobile-screen-user-login-form-website-page-interface-ui-new-profile-registration-email-account_335657-936.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Register Illustration"
              className="w-full max-w-md mx-auto rounded-2xl"
            />

            <h2 className="text-3xl font-bold text-gray-800 mt-8">
              Create Your Account
            </h2>

            <p className="text-gray-500 mt-4 text-lg leading-8">
              Join our modern shopping platform and explore
              premium products with the best shopping experience.
            </p>

            <button
              onClick={() => navigate("/user/login")}
              className="mt-8 bg-black hover:bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold transition"
            >
              Already Have Account
            </button>
          </div>
        </div>
<ToastContainer
      position="top-right"
      autoClose={2000}
      theme="colored"
    />
      </div>
    </div>
  );
};

export default Register;