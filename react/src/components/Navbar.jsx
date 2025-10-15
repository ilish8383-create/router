import React from "react";
import logo1 from '../assets/logo1.png';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-10 bg-white shadow-sm">
      <div className="text-xl font-semibold tracking-widest"><img src={logo1} alt="" className="w-[70px]"/></div>
      <ul className="flex space-x-8 text-gray-600 text-sm uppercase">
        <li className="font-semibold text-gray-900 border-b-2 cursor-pointer hover:border-gray-900 pb-1">Main</li>
        <li className="font-semibold text-gray-900 border-b-2 cursor-pointer hover:border-gray-900 pb-1">Gallery</li>
        <li className="font-semibold text-gray-900 border-b-2 cursor-pointer hover:border-gray-900 pb-1">Projects</li>
        <li className="font-semibold text-gray-900 border-b-2 cursor-pointer hover:border-gray-900 pb-1">Certifications</li>
        <li className="font-semibold text-gray-900 border-b-2 cursor-pointer hover:border-gray-900 pb-1">Contacts</li>
      </ul>
    </nav>
  );
};

export default Navbar;
