import React from 'react';
import { useLocation } from 'react-router-dom';

const CitySelector = () => {
  const location = useLocation();  // Access the state passed from the previous page
  const { country } = location.state || {};

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-6">Select a City in {country}</h1>
      {/* You can add your city selection UI here */}
      <div className="flex justify-center gap-6 mb-4">
        {/* Dummy city selection */}
        <button className="px-6 py-3 rounded-xl font-semibold shadow-md transition bg-blue-600 text-white">
          New York
        </button>
        <button className="px-6 py-3 rounded-xl font-semibold shadow-md transition bg-blue-600 text-white">
          Toronto
        </button>
      </div>
    </div>
  );
};

export default CitySelector;
