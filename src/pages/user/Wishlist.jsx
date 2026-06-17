import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getWishlist, removeWishlist } from "../../redux/slices/userSlice";
import { addToCart } from "../../redux/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Trash2,
  PackageCheck,
} from "lucide-react";

const Wishlist = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { wishlist } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getWishlist());
  }, [dispatch]);

  const handleBuyNow = (item) => {
    dispatch(addToCart(item));
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 sm:px-6 lg:px-10 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Heart className="text-red-500 fill-red-500" size={28} />
            My Wishlist
          </h1>
          <p className="text-gray-500 mt-2">
            Save your favorite products and shop anytime
          </p>
        </div>

        <button
          onClick={() => navigate("/cart")}
          className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition"
        >
          <ShoppingCart size={18} />
          Go To Cart
        </button>
      </div>

      {/* Empty Wishlist */}
      {wishlist.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center">
          <Heart className="mx-auto text-gray-300" size={60} />
          <h2 className="text-2xl font-bold text-gray-700 mt-4">
            Your Wishlist is Empty
          </h2>
          <p className="text-gray-500 mt-2">
            Add products to your wishlist and they will appear here
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Explore Products
          </button>
        </div>
      ) : (
        /* Product Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Product Image */}
              <div className="h-56 bg-gray-50 flex items-center justify-center p-4">
                <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="h-full object-contain hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Product Name */}
                <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-14">
                  {item.name}
                </h3>

                {/* Price */}
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  ₹{item.price}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-500 mt-2 line-clamp-2 min-h-10">
                  {item.description}
                </p>

                {/* Stock */}
                <div className="mt-4">
                  {item.stock > 0 ? (
                    <p className="text-sm text-green-600 flex items-center gap-2 font-medium">
                      <PackageCheck size={16} />
                      In Stock ({item.stock} left)
                    </p>
                  ) : (
                    <p className="text-sm text-red-500 font-medium">
                      Out of Stock
                    </p>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3 mt-6">
                  {/* Buy Now */}
                  <button
                    onClick={() => handleBuyNow(item)}
                    disabled={item.stock === 0}
                    className={`w-full py-3 rounded-xl font-semibold transition ${
                      item.stock === 0
                        ? "bg-gray-200 cursor-not-allowed text-gray-500"
                        : "bg-yellow-400 hover:bg-yellow-500 text-black"
                    }`}
                  >
                    {item.stock === 0 ? "Out of Stock" : "Buy Now"}
                  </button>

                  {/* Remove */}
                  <button
                    onClick={() => dispatch(removeWishlist(item._id))}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <Trash2 size={18} />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;