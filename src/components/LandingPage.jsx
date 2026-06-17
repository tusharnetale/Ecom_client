// //LandingPage.jsx

// import { useNavigate } from "react-router-dom";

// const LandingPage = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="h-screen flex flex-col justify-center items-center bg-linear-to-r from-blue-500 to-purple-600 text-white">
      
//       <h1 className="text-4xl font-bold mb-6">
//         E-Commerce Website
//       </h1>

//       <div className="flex gap-4">
//         <button
//           onClick={() => navigate("/user/login")}
//           className="bg-white text-blue-600 px-5 py-2 rounded"
//         >
//           User Login 
//         </button>

//         <button
//           onClick={() => navigate("/user/register")}
//           className="bg-yellow-400 text-black px-5 py-2 rounded"
//         >
//           Register
//         </button>
//       </div>
//     </div>
//   );
// };

// export default LandingPage;