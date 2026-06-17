
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../services/api";
import {
  Star,
  MessageSquare,
  ArrowRight,
  ShoppingBag,
  Package,
} from "lucide-react";

const AddReview = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const [data, setData] = useState({
    rating: "",
    comment: "",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // product details fetch
        const res = await API.get(`/product/get-product/${id}`);
        setProduct(res.data.product);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(`/review/add-review/${id}`, {
        rating: data.rating,
        comment: data.comment,
      });

      alert("Review added successfully!");
      navigate("/orders");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 py-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">

        {/* LEFT SIDE - PRODUCT DETAILS */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-2 mb-6">
            <Package className="text-orange-500" />
            Product Details
          </h2>

          {product ? (
            <>
              {/* Product Image */}
              <div className="bg-gray-50 rounded-2xl p-6 flex justify-center items-center h-87.5">
                <img
                  src={product.images?.[0]}
                  alt={product.name}
                  className="max-h-full object-contain"
                />
              </div>

              {/* Product Info */}
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-gray-800">
                  {product.name}
                </h3>

                <p className="text-3xl font-bold text-green-600 mt-3">
                  ₹{product.price}
                </p>

                <p className="text-gray-500 mt-4 leading-7">
                  {product.description}
                </p>
              </div>
            </>
          ) : (
            <p className="text-gray-500">
              Loading product details...
            </p>
          )}
        </div>

        {/* RIGHT SIDE - REVIEW FORM */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-orange-500 p-3 rounded-xl">
              <ShoppingBag size={22} className="text-white" />
            </div>

            <h1 className="text-2xl font-bold text-gray-800">
              Write Review
            </h1>
          </div>

          <h2 className="text-4xl font-bold text-gray-900">
            Share Your Experience
          </h2>

          <p className="text-gray-500 mt-2">
            Your review helps others make better decisions
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 mt-8"
          >
            {/* Rating */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Product Rating
              </label>

              <div className="mt-2 flex items-center border rounded-xl px-4 py-3 bg-gray-50">
                <Star className="text-yellow-500" size={20} />

                <select
                  value={data.rating}
                  onChange={(e) =>
                    setData({
                      ...data,
                      rating: e.target.value,
                    })
                  }
                  className="w-full bg-transparent outline-none ml-3"
                  required
                >
                  <option value="">
                    Select Rating
                  </option>
                  <option value="1">1 ⭐ Poor</option>
                  <option value="2">2 ⭐⭐ Fair</option>
                  <option value="3">3 ⭐⭐⭐ Good</option>
                  <option value="4">4 ⭐⭐⭐⭐ Very Good</option>
                  <option value="5">5 ⭐⭐⭐⭐⭐ Excellent</option>
                </select>
              </div>
            </div>

            {/* Comment */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Your Comment
              </label>

              <div className="mt-2 border rounded-xl px-4 py-3 bg-gray-50">
                <div className="flex items-start gap-3">
                  <MessageSquare
                    className="text-gray-400 mt-1"
                    size={20}
                  />

                  <textarea
                    rows="5"
                    placeholder="Write your honest review here..."
                    value={data.comment}
                    onChange={(e) =>
                      setData({
                        ...data,
                        comment: e.target.value,
                      })
                    }
                    className="w-full bg-transparent outline-none resize-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
            >
              Submit Review
              <ArrowRight size={18} />
            </button>

            <p className="text-center text-gray-500">
              <span
                onClick={() => navigate("/orders")}
                className="text-orange-500 font-semibold cursor-pointer"
              >
                Back to Orders
              </span>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
};

export default AddReview;