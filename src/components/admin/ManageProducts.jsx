import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { toast } from "react-toastify";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  getProducts,
  deleteProduct,
  updateProduct,
} from "../../redux/slices/productSlice";

const ManageProducts = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.product);

  const [editData, setEditData] = useState(null);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  // DELETE
  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
     toast.success("Product deleted successfully", {
        autoClose: 2000,
      });

  };

  // EDIT
  const handleEdit = (product) => {
    setEditData(product);
    // toast.success("Product updated successfully", {
    //     autoClose: 2000,
    //   });
  };

  // UPDATE (🔥 FormData)
  const handleUpdate = () => {
    const formData = new FormData();

    formData.append("name", editData.name);
    formData.append("price", editData.price);
    formData.append("description", editData.description || "");
    formData.append("stock", editData.stock || 0);

    // images
    if (editData.newImages) {
      for (let i = 0; i < editData.newImages.length; i++) {
        formData.append("images", editData.newImages[i]);
      }
    }

    // video
    if (editData.newVideo) {
      formData.append("video", editData.newVideo);
    }

    dispatch(
      updateProduct({
        id: editData._id,
        data: formData,
      }),
    );

     toast.success("Product updated successfully", {
    autoClose: 2000,
  });

    setEditData(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Manage Products
            </h2>
            <p className="text-gray-500 mt-1">
              Manage all products from one place
            </p>
          </div>

          <div className="bg-white shadow-md px-5 py-3 rounded-xl">
            <span className="text-gray-600">Total Products</span>
            <h3 className="font-bold text-xl text-indigo-600">
              {products.length}
            </h3>
          </div>
        </div>

        {/* EDIT FORM */}
        {editData && (
          <div className="bg-white shadow-xl rounded-2xl p-6 mb-8 border">
            <h3 className="text-xl font-semibold mb-5 text-gray-700">
              Update Product
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={editData.name}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    name: e.target.value,
                  })
                }
                placeholder="Product Name"
              />

              <input
                className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={editData.price}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    price: e.target.value,
                  })
                }
                placeholder="Price"
              />

              <input
                className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={editData.stock}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    stock: e.target.value,
                  })
                }
                placeholder="Stock"
              />

              <input
                type="file"
                multiple
                className="border rounded-lg p-3"
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    newImages: e.target.files,
                  })
                }
              />

              <input
                type="file"
                className="border rounded-lg p-3"
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    newVideo: e.target.files[0],
                  })
                }
              />
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={handleUpdate}
                className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-lg font-semibold"
              >
                Update Product
              </button>

              <button
                onClick={() => setEditData(null)}
                className="bg-gray-500 hover:bg-gray-600 transition text-white px-6 py-3 rounded-lg font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* TABLE CARD */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="p-4 text-left">Product</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Images</th>
                  <th className="p-4">Video</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((p) => (
                  <tr
                    key={p._id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-4 font-medium text-gray-700">{p.name}</td>

                    <td className="p-4 text-center font-semibold text-green-600">
                      ₹{p.price}
                    </td>

                    <td className="p-4 text-center">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {p.stock}
                      </span>
                    </td>

                    {/* Images */}
                    <td className="p-4">
                      <div className="flex gap-2 flex-wrap">
                        {p.images?.map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt=""
                            className="w-14 h-14 rounded-lg object-cover border shadow-sm"
                          />
                        ))}
                      </div>
                    </td>

                    {/* Video */}
                    <td className="p-4">
                      {p.video && (
                        <video
                          className="rounded-lg border"
                          width="120"
                          controls
                        >
                          <source src={p.video} />
                        </video>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(p)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(p._id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center py-10 text-gray-500">
                      No Products Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <ToastContainer
  position="top-right"
  autoClose={2000}
  theme="colored"
/>
    </div>
  );
};

export default ManageProducts;
