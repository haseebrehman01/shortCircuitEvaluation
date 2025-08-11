import { useState } from "react";

const ShortCircuitExample = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState("");

  return (
    <>
      {/* Tailwind CSS CDN */}
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css" 
        rel="stylesheet" 
      />
      
      <section className="max-w-6xl mx-auto p-4 sm:p-6 md:p-8">
        <div className="bg-gray-100 rounded-xl p-4 sm:p-6 md:p-8 shadow-lg">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-4 sm:mb-6 md:mb-8">
            Welcome to the ShortCircuit Evaluation!
          </h1>

          {/* Conditional rendering using short circuit evaluation */}
          {isLoggedIn && (
            <p className="text-green-600 text-lg sm:text-xl font-bold text-center my-4 sm:my-6">
              You are logged in!
            </p>
          )}

          {/* Another example of short circuit evaluation */}
          {user ? (
            <div className="text-blue-600 text-lg sm:text-xl text-center my-4 sm:my-6">
              Hello {user}!
            </div>
          ) : (
            <h1 className="text-red-600 text-xl sm:text-2xl text-center my-4 sm:my-6">
              Please log in!
            </h1>
          )}

          {/* Responsive button grid - single column on mobile, 2 on tablet, 3 on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8">
            <button 
              className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg text-sm sm:text-base w-full"
              onClick={() => {
                setIsLoggedIn(!isLoggedIn);
              }}
            >
              Toggle Login State
            </button>
            
            <button  
              className="bg-green-500 hover:bg-green-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg text-sm sm:text-base w-full"
              onClick={() => {
                setUser("haseeb");
              }} 
            >
              Set User
            </button>
            
            <button 
              className="bg-red-500 hover:bg-red-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg text-sm sm:text-base w-full sm:col-span-2 lg:col-span-1"
              onClick={() => setUser("")}
            >
              Clear User
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShortCircuitExample;