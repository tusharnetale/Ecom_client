
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../../redux/slices/productSlice";
import { addToCart } from "../../redux/slices/cartSlice";
import { addWishlist, removeWishlist } from "../../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products } = useSelector((state) => state.product);
  const { wishlist } = useSelector((state) => state.user || {});

  // ✅ Search State
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const isInWishlist = (id) => {
    return wishlist?.some((item) => item._id === id);
  };

  // ✅ Filter Products
  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-8">
      
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Explore Products
        </h1>

        <p className="text-gray-500 mt-2">
          Discover premium products with modern shopping experience
        </p>
      </div>

      {/* 🔍 Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Wishlist Button */}
              <div className="relative">
                <button
                  onClick={() => {
                    if (isInWishlist(p._id)) {
                      dispatch(removeWishlist(p._id));
                    } else {
                      dispatch(addWishlist(p._id));
                      navigate("/wishlist");
                    }
                  }}
                  className="absolute top-4 right-4 z-10 bg-white shadow-md rounded-full w-10 h-10 flex items-center justify-center text-xl hover:scale-110 transition"
                >
                  {isInWishlist(p._id) ? "❤️" : "🤍"}
                </button>

                {/* Product Image */}
                <div className="h-56 bg-gray-100 flex items-center justify-center p-4">
                  <img
                    src={p.images?.[0]}
                    alt={p.name}
                    className="h-full object-contain group-hover:scale-105 transition duration-300"
                  />
                </div>
              </div>

              {/* Product Content */}
              <div className="p-5">
                {/* Product Name */}
                <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-14">
                  {p.name}
                </h3>

                {/* Price */}
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  ₹{p.price}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-500 mt-2 line-clamp-2 min-h-10">
                  {p.description}
                </p>

                {/* Stock */}
                <p
                  className={`mt-2 text-sm font-medium ${
                    p.stock > 0
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {p.stock > 0
                    ? `In Stock (${p.stock})`
                    : "Out Of Stock"}
                </p>

                {/* Buttons */}
                <div className="flex flex-col gap-3 mt-6">
                  <button
                    onClick={() => dispatch(addToCart(p))}
                    disabled={p.stock === 0}
                    className={`w-full font-semibold py-3 rounded-xl transition duration-300 ${
                      p.stock > 0
                        ? "bg-yellow-400 hover:bg-yellow-500 text-black"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {p.stock > 0
                      ? "Add to Cart"
                      : "Out Of Stock"}
                  </button>

                  <button
                    onClick={() => navigate("/cart")}
                    className="w-full bg-gray-900 hover:bg-black text-white font-semibold py-3 rounded-xl transition duration-300"
                  >
                    Go to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10">
            <h2 className="text-xl font-semibold text-gray-500">
              No Products Found
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;