import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

import { Provider } from "react-redux";
import { store } from "./redux/store";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PayPalScriptProvider
      options={{
        clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID,
      }}
      > 
    <Provider store={store}>   {/* ✅ IMPORTANT */}
      <App />
    </Provider>
    </PayPalScriptProvider>
  </StrictMode>
);


// import { PayPalScriptProvider } from "@paypal/react-paypal-js";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <Provider store={store}>
//     <PayPalScriptProvider
//       options={{
//         clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID,
//       }}
//     >
//       <App />
//     </PayPalScriptProvider>
//   </Provider>
// );