import React from 'react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="text-center text-white px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6">Welcome to ABC Company</h1>
        <p className="text-xl sm:text-2xl md:text-3xl mb-8 md:mb-10">Innovative Software Solutions for Your Business</p>
        <button className="bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 text-lg sm:text-xl">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Home;
