import { BrowserRouter, Routes, Route } from "react-router-dom";

// 🌐 Pages
import LandingPage from "./pages/LandingPage";
import AdminPage from "./pages/AdminPage";

// 👤 User Pages
import UserLogin from "./pages/user/UserLogin";
import Register from "./pages/user/Register";
import Home from "./pages/user/Home";
import Wishlist from "./pages/user/Wishlist";
import Cart from "./pages/user/Cart";
import OrderPage from "./pages/user/OrderPage";
// App.jsx me route add karo

import AddReview from "./pages/user/AddReview";

// 👤 User Layout
import UserNavbar from "./components/user/NavbarUser";
import UserFooter from "./components/user/UserFooter";

// 🛠 Admin Components
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Dashboard from "./components/admin/Dashboard";
import AddProduct from "./components/admin/AddProduct";
import ManageProducts from "./components/admin/ManageProducts";
import Users from "./components/admin/Users";

// 🔒 Protected Route
import ProtectedRoute from "./components/ProtectedRoute";
import Orders from "./pages/user/Orders";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {/* 🌐 Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* 👤 USER LOGIN + REGISTER */}
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/user/register" element={<Register />} />

          {/* 👤 USER HOME */}
          <Route
            path="/home"
            element={
              <>
                <UserNavbar />
                <Home />
                <UserFooter />
              </>
            }
          />

          {/* 👤 USER WISHLIST */}
          <Route
            path="/wishlist"
            element={
              <>
                <UserNavbar />
                <Wishlist />
                <UserFooter />
              </>
            }
          />

          {/* 👤 USER CART */}
          <Route
            path="/cart"
            element={
              <>
                <UserNavbar />
                <Cart />
                <UserFooter />
              </>
            }
          />

          {/* 👤 USER ORDER PAGE */}
          <Route
            path="/order"
            element={
              <>
                <UserNavbar />
                <OrderPage />
                <UserFooter />
              </>
            }
          />
          <Route
            path="/orders"
            element={
              <>
                <UserNavbar />
                <Orders />
                <UserFooter />
              </>
            }
          />

          <Route path="/add-review/:id" element={<AddReview />} />

          {/* 🛠 ADMIN LOGIN */}
          <Route path="/login" element={<AdminPage />} />

          {/* 🔒 ADMIN PANEL */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <div className="flex h-screen">
                  {/* Sidebar */}
                  <Sidebar />

                  <div className="flex-1 flex flex-col">
                    {/* Navbar */}
                    <Navbar />

                    {/* Main Content */}
                    <div className="p-4 flex-1 overflow-y-auto bg-gray-100">
                      <Routes>
                        <Route path="dashboard" element={<Dashboard />} />

                        <Route path="add-product" element={<AddProduct />} />

                        <Route path="products" element={<ManageProducts />} />

                        <Route path="users" element={<Users />} />
                      </Routes>
                    </div>

                    {/* Footer */}
                    <Footer />
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
