import React from 'react';
import biruLogo from '../assets/biru-logo.png';
import biruMan from '../assets/refined.jpg';



const HeroSection = () => {
  // biruMan should be the imported image variable or the path to your image asset
  const manImagePath = biruMan || "/path/to/biru/man/image.png";

  return (
    // The background should be a dark blue, similar to the image
    <div className="relative bg-blue-950 text-white min-h-[600px] flex flex-col">

      {/* --- Abstract Background Pattern --- */}
      {/* This layer provides the repeating geometric/circuit-like background pattern */}
      <div className="absolute inset-0 z-0 opacity-10" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M10 0l-10 10V0h10zM0 90l10 10V90H0zm90 10l10-10v10H90zm10-90l-10-10v10h10zM50 0v50h50V0H50zm0 100v-50h50v50H50zM0 50h50V0H0v50zm0 50h50V50H0v50z\' fill=\'#334155\' fill-opacity=\'0.2\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
      }}></div>
      
      {/* --- Navbar --- */}
      <nav className="relative z-10 container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-4xl font-extrabold mr-2 text-cyan-400">b</span>
          <span className="text-2xl font-bold">biru</span>
        </div>
        <div className="hidden lg:flex space-x-8 text-sm">
          <a href="#" className="hover:text-cyan-400">Home</a>
          <a href="#" className="hover:text-cyan-400">About us</a>
          <div className="relative group">
            <button className="flex items-center hover:text-cyan-400">
              Services
              <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
          </div>
          <a href="#" className="hover:text-cyan-400">Contact us</a>
          <div className="relative group">
            <button className="flex items-center hover:text-cyan-400">
              Pages
              <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
          </div>
        </div>
        <button className="bg-cyan-500 hover:bg-cyan-600 text-blue-950 font-bold py-2 px-6 rounded text-sm transition-colors duration-300">
          Get Started
        </button>
      </nav>

      {/* --- Hero Content --- */}
      {/* The main content area: flex-grow ensures it takes up available vertical space */}
      <div className="relative z-10 container mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-between flex-grow">
        
        {/* 1. Text Content Half - Explicitly set to w-1/2 on large screens */}
        <div className="lg:w-1/2 text-center lg:text-left mb-10 lg:mb-0 self-stretch pr-4">
          <p className="text-cyan-400 uppercase tracking-widest text-xs mb-4">WELCOME TO BIRU</p>
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            We solve business problems with technology.
          </h1>
          <p className="text-lg mb-8 max-w-lg mx-auto lg:mx-0 text-gray-300">
            Our performance is your success. Our passion is innovation. Our expertise is unmatched. We get you more.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Get Started Button (Cyan background) */}
            <button className="bg-cyan-500 hover:bg-cyan-600 text-blue-950 font-bold py-3 px-8 rounded-lg transition-colors duration-300">
              Get Started
            </button>
            {/* View Case Study Button (Outlined in White/Cyan) */}
            <button className="border-2 border-cyan-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-cyan-500 hover:text-blue-950 transition-colors duration-300">
              View Case Study
            </button>
          </div>
        </div>
        
        {/* 2. Image Content Half (50% width and height matching text) */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end self-stretch">
          
          {/* Inner container to hold the image and its unique abstract shapes */}
          {/* w-full and h-full ensure it takes up all available space in its column */}
          <div className="relative w-full h-full max-w-lg flex items-center justify-center">
            
            {/* Placeholder for the main image with correct sizing classes */}
            <img 
              src={manImagePath} 
              alt="Man working on a laptop" 
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
            
            {/* --- Image-specific Abstract Shapes --- */}
            {/* Large diagonal line/oval behind the man */}
            <div className="absolute top-1/4 left-1/4 w-3/4 h-1/2 bg-indigo-500 opacity-20 transform -skew-y-12"></div>
            {/* Other small shapes (circles, pluses) to match the image */}
            <div className="absolute -top-6 right-1/4 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
            <div className="absolute top-10 right-10 w-8 h-8 bg-pink-500 opacity-20 rounded-full"></div>
            <div className="absolute bottom-1/4 left-0 w-6 h-6 border-2 border-cyan-400 transform rotate-45"></div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

