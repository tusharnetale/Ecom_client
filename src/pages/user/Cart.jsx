import { useSelector, useDispatch } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeItem,
} from "../../redux/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  PackageCheck,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

const Cart = () => {
  const { items, total } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // check if any product is out of stock
  const hasOutOfStock = items.some(
    (item) => item.stock === 0 || item.quantity > item.stock
  );

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 sm:px-6 lg:px-10 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <ShoppingCart size={30} className="text-orange-500" />
            My Cart
          </h1>
          <p className="text-gray-500 mt-2">
            Review your selected products before placing the order
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          Continue Shopping
        </button>
      </div>

      {/* Empty Cart */}
      {items.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center">
          <ShoppingCart
            className="mx-auto text-gray-300"
            size={60}
          />
          <h2 className="text-2xl font-bold text-gray-700 mt-4">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 mt-2">
            Add products to your cart and they will appear here
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Explore Products
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Side - Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5 hover:shadow-lg transition"
              >
                <div className="flex flex-col md:flex-row gap-5">
                  {/* Product Image */}
                  <div className="w-full md:w-40 h-40 bg-gray-50 rounded-2xl flex items-center justify-center p-4">
                    <img
                      src={item.images?.[0]}
                      alt={item.name}
                      className="h-full object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-2xl font-bold text-gray-900 mt-2">
                      ₹{item.price}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                      {item.description}
                    </p>

                    {/* Stock Info */}
                    <div className="mt-3">
                      {item.stock === 0 ? (
                        <p className="text-red-500 font-medium flex items-center gap-2">
                          <AlertCircle size={16} />
                          Out of Stock
                        </p>
                      ) : (
                        <p className="text-green-600 font-medium flex items-center gap-2">
                          <PackageCheck size={16} />
                          Available Stock: {item.stock}
                        </p>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 mt-5">
                      <button
                        onClick={() =>
                          dispatch(decreaseQty(item._id))
                        }
                        className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                      >
                        <Minus size={18} />
                      </button>

                      <span className="text-lg font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => {
                          if (item.quantity < item.stock) {
                            dispatch(increaseQty(item._id));
                          }
                        }}
                        disabled={
                          item.quantity >= item.stock ||
                          item.stock === 0
                        }
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          item.quantity >= item.stock ||
                          item.stock === 0
                            ? "bg-gray-100 cursor-not-allowed"
                            : "bg-gray-100 hover:bg-gray-200"
                        }`}
                      >
                        <Plus size={18} />
                      </button>
                    </div>

                    {/* Max Stock Message */}
                    {item.quantity >= item.stock &&
                      item.stock > 0 && (
                        <p className="text-red-500 text-sm mt-2">
                          Maximum stock reached
                        </p>
                      )}

                    {/* Remove Button */}
                    <button
                      onClick={() =>
                        dispatch(removeItem(item._id))
                      }
                      className="mt-4 text-red-500 font-medium flex items-center gap-2 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side - Order Summary */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-fit sticky top-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Total Items</span>
                <span>{items.length}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>Free</span>
              </div>

              <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={() => navigate("/order")}
              disabled={hasOutOfStock || items.length === 0}
              className={`w-full mt-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition ${
                hasOutOfStock || items.length === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600 text-white"
              }`}
            >
              {hasOutOfStock
                ? "Cannot Place Order"
                : "Place Order"}
              <ArrowRight size={18} />
            </button>

            {hasOutOfStock && (
              <p className="text-sm text-red-500 mt-3 text-center">
                Some items are out of stock. Please update your cart.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;