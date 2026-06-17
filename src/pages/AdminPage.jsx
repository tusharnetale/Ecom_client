import { useDispatch } from "react-redux";
import { loginAdmin } from "../redux/slices/authSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await dispatch(loginAdmin(form));

    console.log(res);

    if (res.payload?.token) {
      
      // save token
      localStorage.setItem(
        "token",
        res.payload.token
      );
        toast.success("Admin logged in successfully", {
        autoClose: 2000,
      });
      navigate("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6">
          Admin Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Email"
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="border p-2 rounded"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
            className="border p-2 rounded"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded"
          >
            Login
          </button>

        </form>
      </div>
      <ToastContainer
      position="top-right"
      autoClose={2000}
      theme="colored"
    />
    </div>
  );
};

export default AdminPage;