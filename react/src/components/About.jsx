import React from "react";
import rasm1 from '../assets/rasm1.jpg';
import rasm2 from '../assets/rasm3.jpg';
import rasm3 from '../assets/rasm2.jpg';

const About = () => {
  return (
    <section className="bg-gray-50 px-10 py-20 flex flex-col lg:flex-row items-center">
      <div className="grid grid-cols-2 gap-4 flex-1 mb-8 lg:mb-0">
        <img src={rasm1} alt="img1" className="w-full h-40 object-cover" />
        <img src={rasm2} alt="img2" className="w-full h-40 object-cover" />
        <img src={rasm3} alt="img3" className="w-full h-40 object-cover col-span-2" />
      </div>
      <div className="flex-1 lg:pl-16">
        <h2 className="text-4xl font-semibold mb-4 text-[#BDBDBD]">About</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
        Lorem Ipsum is simply dummy text of the printing and <br />
        typesetting industry. Lorem Ipsum has been the <br />
        industry's standard dummy text ever since the 1500s, <br />
        when an unknown printer took a galley of type and <br />
        scrambled it to make a type specimen book. It has <br />
        survived not only five centuries, but also the leap into <br />
        electronic typesetting, remaining essentially unchanged.
        </p>
        <button className="border cursor-pointer border-gray-400 px-6 py-2 text-gray-700 text-sm uppercase hover:bg-[#333333] hover:text-white transition-all duration-[500ms]">
          Read More →
        </button>
      </div>
    </section>
  );
};

export default About;
