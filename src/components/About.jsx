import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-cyan-300 text-bold py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-8 sm:mb-10">About Us</h1>
        <p className="text-lg sm:text-xl text-gray-700 mb-6 sm:mb-8 leading-relaxed">
          ABC Company is a software development company located in Nyanza District, Southern Province – Rwanda.
          We specialize in creating innovative software solutions to meet the needs of our clients.
        </p>
        <p className="text-lg sm:text-xl text-gray-700 mb-6 sm:mb-8 leading-relaxed">
          Our team of experienced developers is dedicated to delivering high-quality products that are user-friendly and efficient.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-gray-100 p-6 sm:p-8 rounded-lg">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">To provide cutting-edge software solutions that drive business growth and innovation.</p>
          </div>
          <div className="bg-gray-100 p-6 sm:p-8 rounded-lg">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">To be the leading software development company in Rwanda, known for excellence and innovation.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
