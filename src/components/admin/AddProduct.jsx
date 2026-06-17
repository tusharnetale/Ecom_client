import { useDispatch } from "react-redux";
import { addProduct } from "../../redux/slices/productSlice";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddProduct = () => {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validation
    if (!form.name || !form.price || !form.stock || !form.description) {
      setError("All fields are required!");
      return;
    }

    if (!image) {
      setError("Product image is required!");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      // text fields
      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("stock", form.stock);
      formData.append("description", form.description);

      // image upload
      if (image) {
        formData.append("images", image);
      }

      // video upload
      if (video) {
        formData.append("video", video);
      }

      // redux dispatch
      const result = await dispatch(addProduct(formData));

      if (result.payload?.product) {
        setSuccess(true);
        toast.success("Product added successfully!", {
          autoClose: 2000,
        });
        // reset form
        setForm({
          name: "",
          price: "",
          stock: "",
          description: "",
        });

        setImage(null);
        setVideo(null);

        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError("Failed to add product. Try again.");
      }
      toast.success("Product added successfully!", {
        autoClose: 2000,
      });
    } catch (err) {
      toast.error(error.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">

      <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-6">

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          ➕ Add New Product
        </h2>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            ❌ {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            ✅ Product Added Successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Enter product name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Price
            </label>

            <input
              type="number"
              placeholder="Enter price"
              value={form.price}
              onChange={(e) =>
                setForm({
                  ...form,
                  price: e.target.value,
                })
              }
              className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Stock
            </label>

            <input
              type="number"
              placeholder="Enter stock quantity"
              value={form.stock}
              onChange={(e) =>
                setForm({
                  ...form,
                  stock: e.target.value,
                })
              }
              className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <textarea
              rows="4"
              placeholder="Enter product description"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
              className="w-full border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Product Image
            </label>

            <input
              type="file"
              onChange={(e) =>
                setImage(e.target.files[0])
              }
              className="w-full border rounded-md p-2"
              accept="image/*"
            />
          </div>

          {/* Video Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Product Video
            </label>

            <input
              type="file"
              onChange={(e) =>
                setVideo(e.target.files[0])
              }
              className="w-full border rounded-md p-2"
              accept="video/*"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-md transition"
          >
            Add Product
          </button>

        </form>
      </div>
       <ToastContainer
        position="top-right"
        autoClose={3000}
      />
    </div>
  );
};

export default AddProduct;