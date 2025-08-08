import React from 'react';

export default function Navbar() {
  return (
    <div className="flex justify-between items-center bg-gray-800 p-4">
      <div className="h-10 w-10 cursor-pointer">
        <img src="icon.png" alt="App Icon" />
      </div>
      <div className="flex space-x-4 ">
        <div className="cursor-pointer">
          <img className='h-10 w-20' src="ios.png" alt="Download on App Store" />
        </div>
        <div className="cursor-pointer">
          <img className='h-10 w-20' src="google.png" alt="Get it on Google Play" />
        </div>
      </div>
    </div>
  );
}
