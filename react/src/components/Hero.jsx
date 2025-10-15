import React from "react";
import menu1 from '../assets/menu1.png';

const Hero = () => {
  return (
    <section className="flex flex-col lg:flex-row justify-between px-10 py-16 bg-white">
      <div className="flex-1">
        <h2 className="text-gray-400 text-5xl font-light mb-2">PROJECT</h2>
        <h1 className="text-5xl font-bold mb-8">Lorum</h1>
        <button className="border cursor-pointer border-gray-400 px-6 py-2 text-gray-700 text-sm uppercase hover:bg-[#333333] hover:text-white transition-all duration-[500ms]">
          View Project →
        </button>
      </div>
      <div className="flex-1">
        <img
          src={menu1}
          alt="project"
          className="w-full h-[450px] object-cover rounded-md" />
      </div>
    </section>
  );
};

export default Hero;
