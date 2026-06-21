import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../../redux/slices/cartSlice";
import { buyProduct } from "../../redux/slices/orderSlice";
import {
  MapPin,
  ShoppingBag,
  CreditCard,
  ShieldCheck,
  Truck,
  ArrowRight,
} from "lucide-react";
import { PayPalButtons } from "@paypal/react-paypal-js";



const OrderPage = () => {
  const [address, setAddress] = useState("");
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  // Total Price
const totalAmount = items.reduce(
  (acc, item) => acc + item.price * item.quantity,
  0
);
  const placeOrder = () => {
    items.forEach((item) => {
      dispatch(
        buyProduct({
          productId: item._id,
          quantity: item.quantity,
          address,
        }),
      );
    });

    dispatch(clearCart());
    alert("Order placed successfully!");
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] px-4 sm:px-6 lg:px-10 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ShoppingBag className="text-orange-500" size={30} />
          Secure Checkout
        </h1>
        <p className="text-gray-500 mt-2">
          Complete your order with fast delivery and secure payment
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Address */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <MapPin className="text-orange-500" size={22} />
              Delivery Address
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Enter your complete shipping address for fast delivery
            </p>

            <textarea
              placeholder="Enter your full delivery address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={5}
              className="w-full mt-5 border border-gray-200 rounded-2xl p-4 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
            />
          </div>

          {/* Payment Info */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <CreditCard className="text-orange-500" size={22} />
              Payment Method
            </h2>

            <div className="mt-5 bg-gray-50 border rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Cash on Delivery
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Pay securely when your order arrives
                  </p>
                </div>

                <div className="w-5 h-5 rounded-full border-4 border-orange-500"></div>
              </div>
            </div>
          </div>

          {/* Trust Section */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <ShieldCheck className="text-green-500 mb-3" size={28} />
              <h3 className="font-semibold text-gray-800">Secure Checkout</h3>
              <p className="text-sm text-gray-500 mt-1">
                100% secure payment protection for all orders
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <Truck className="text-blue-500 mb-3" size={28} />
              <h3 className="font-semibold text-gray-800">Fast Delivery</h3>
              <p className="text-sm text-gray-500 mt-1">
                Quick and reliable shipping to your doorstep
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - ORDER SUMMARY */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-fit sticky top-6">
          <h2 className="text-2xl font-bold text-gray-800">Order Summary</h2>

          <div className="mt-6 space-y-4">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex justify-between border-b pb-3"
              >
                <div>
                  <h3 className="font-medium text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>

                <p className="font-semibold text-gray-900">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          {/* Pricing */}
          <div className="mt-6 space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Items Total</span>
              <span>₹{totalAmount}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>

            <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-900">
              <span>Total Payable</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>

          {/* Confirm Button */}
          {/* <button
            onClick={placeOrder}
            className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition"
          >
            Confirm Order
            <ArrowRight size={18} />
          </button> */}

          <div className="mt-8">
            <PayPalButtons
              createOrder={(data, actions) => {
                return actions.order.create({
                  purchase_units: [
                    {
                      amount: {
                        value: totalAmount.toString(),
                      },
                    },
                  ],
                });
              }}
              onApprove={async (data, actions) => {
                await actions.order.capture();

                alert("Payment Successful ✅");

                placeOrder();
              }}
              onError={(err) => {
                console.log(err);
                alert("Payment Failed ❌");
              }}
            />
          </div>

          <p className="text-xs text-gray-500 text-center mt-4">
            By placing your order, you agree to our terms and conditions
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
