import React from "react";
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';
import img5 from '../assets/img5.png';

const Projects = () => {
  return (
    <section className="px-10 py-20 bg-gray-50">
      <h2 className="text-5xl text-[#BDBDBD] text-center mb-12">Our Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative group">
          <img src={img1} alt="Sample Project" className="w-full h-56 object-cover" />
          <div className="absolute inset-0 bg-[#333333] bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer text-white transition">
            <span className="text-lg">View More →</span>
          </div>
        </div>
        <img src={img2} alt="Project 2" className="w-full h-56 object-cover" />
        <img src={img3} alt="Project 3" className="w-full h-56 object-cover" />
        <img src={img4} alt="Project 4" className="w-full h-56 object-cover" />
        <img src={img5} alt="Project 5" className="w-full h-56 object-cover" />
      </div>
      <div className="text-center mt-10">
        <button className="border cursor-pointer border-gray-400 px-6 py-2 text-gray-700 text-sm uppercase hover:bg-[#333333] ml-350 hover:text-white transition-all duration-[500ms]">
          All Projects →
        </button>
      </div>
    </section>
  );
};

export default Projects;
