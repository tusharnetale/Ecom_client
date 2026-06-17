import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrders } from "../../redux/slices/orderSlice";
import { useNavigate } from "react-router-dom";
import {
  Package,
  CalendarDays,
  Star,
  Truck,
  ShoppingBag,
} from "lucide-react";

const Orders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { orders } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(getOrders());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 sm:px-6 lg:px-10 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ShoppingBag className="text-orange-500" size={30} />
          My Orders
        </h1>

        <p className="text-gray-500 mt-2">
          Track your recent purchases and manage product reviews
        </p>
      </div>

      {/* Empty Orders */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center">
          <Package
            className="mx-auto text-gray-300"
            size={60}
          />

          <h2 className="text-2xl font-bold text-gray-700 mt-4">
            No Orders Found
          </h2>

          <p className="text-gray-500 mt-2">
            Your purchased products will appear here
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) =>
            order.items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 p-6"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Product Image */}
                  <div className="w-full lg:w-40 h-40 bg-gray-50 rounded-2xl flex items-center justify-center p-4">
                    <img
                      src={item.product?.images?.[0]}
                      alt={item.product?.name}
                      className="h-full object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-800">
                      {item.product?.name}
                    </h2>

                    <div className="mt-4 space-y-2">
                      <p className="text-gray-600 flex items-center gap-2">
                        <Package size={16} />
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-green-600 font-bold text-lg">
                        ₹{order.totalPrice}
                      </p>

                      <p className="text-gray-500 flex items-center gap-2 text-sm">
                        <CalendarDays size={16} />
                        Ordered on:{" "}
                        {new Date(
                          order.createdAt
                        ).toLocaleDateString()}
                      </p>

                      <p className="text-blue-600 font-medium flex items-center gap-2">
                        <Truck size={16} />
                        Status: {order.status || "Placed"}
                      </p>
                    </div>
                  </div>

                  {/* Review Button */}
                  <div className="flex items-center">
                    <button
                      onClick={() =>
                        navigate(
                          `/add-review/${item.product._id}`
                        )
                      }
                      className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition"
                    >
                      <Star size={18} />
                      Write Review
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Orders;