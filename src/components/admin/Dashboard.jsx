import {
  Package,
  Users,
  ShoppingCart,
  TrendingUp,
  DollarSign,
  Activity,
} from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-[#f7f8fc] p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back! Here’s your store performance overview.
        </p>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Products */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 font-medium">
                Total Products
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                100
              </h2>
            </div>

            <div className="bg-orange-100 p-4 rounded-2xl">
              <Package className="text-orange-500" size={28} />
            </div>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 font-medium">
                Total Users
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                50
              </h2>
            </div>

            <div className="bg-blue-100 p-4 rounded-2xl">
              <Users className="text-blue-500" size={28} />
            </div>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 font-medium">
                Total Orders
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                30
              </h2>
            </div>

            <div className="bg-green-100 p-4 rounded-2xl">
              <ShoppingCart className="text-green-500" size={28} />
            </div>
          </div>
        </div>
      </div>

      {/* Extra Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Revenue Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 p-3 rounded-xl">
              <DollarSign className="text-purple-500" size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800">
              Revenue Overview
            </h2>
          </div>

          <h3 className="text-4xl font-bold text-gray-900">
            ₹45,000
          </h3>

          <p className="text-gray-500 mt-2">
            Total revenue generated this month
          </p>
        </div>

        {/* Growth Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-pink-100 p-3 rounded-xl">
              <TrendingUp className="text-pink-500" size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800">
              Growth Status
            </h2>
          </div>

          <h3 className="text-4xl font-bold text-gray-900">
            +18%
          </h3>

          <p className="text-gray-500 mt-2">
            Store growth compared to last month
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mt-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gray-100 p-3 rounded-xl">
            <Activity className="text-gray-700" size={24} />
          </div>

          <h2 className="text-xl font-bold text-gray-800">
            Recent Activity
          </h2>
        </div>

        <div className="space-y-4">
          <div className="border-b pb-3">
            <p className="font-medium text-gray-800">
              New product added
            </p>
            <p className="text-sm text-gray-500">
              iPhone 15 Pro added to inventory
            </p>
          </div>

          <div className="border-b pb-3">
            <p className="font-medium text-gray-800">
              New order received
            </p>
            <p className="text-sm text-gray-500">
              Order #1024 placed successfully
            </p>
          </div>

          <div>
            <p className="font-medium text-gray-800">
              New user registered
            </p>
            <p className="text-sm text-gray-500">
              User account created successfully
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;