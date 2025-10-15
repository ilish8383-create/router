import React from "react";
import logo2 from '../assets/logo2.png';

const Footer = () => {
  return (
    <footer className="bg-[#2C2C2C] text-gray-300 px-10 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
        <div>
        <img src={logo2} alt="" className="w-[70px]"/>
          <p>Digital Project</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Information</h4>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer">Main</li>
            <li className="cursor-pointer">Gallery</li>
            <li className="cursor-pointer">Projects</li>
            <li className="cursor-pointer">Certifications</li>
            <li className="cursor-pointer">Contacts</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contacts</h4>
          <p className="cursor-pointer">1234 Sample Street,<br /> Austin Texas 78704</p><br /> 
          <p className="cursor-pointer">512.333.2222</p><br />
          <p className="cursor-pointer">sampleemail@gmail.com</p><br />
        </div>
        <div>
          <h4 className="font-semibold mb-3">Social Media</h4>
          <div className="flex space-x-4 text-xl">
            <i className="cursor-pointer fab fa-facebook-f"></i>
            <i className="cursor-pointer fab fa-twitter"></i>
            <i className="cursor-pointer fab fa-linkedin-in"></i>
            <i className="cursor-pointer fab fa-pinterest-p"></i>
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-gray-500 mt-8">
        © 2025 All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
