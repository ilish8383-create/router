import React from "react";

const Focus = () => {
  return (
    <section className="px-10 py-16 text-center bg-white">
      <h2 className="text-5xl font-semibold text-[#BDBDBD] mb-12">Main Focus / Mission Statement</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        <div>
          <h3 className="text-6xl text-gray-200 font-bold">1</h3>
          <p className="mt-4 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            efficitur, lectus et facilisis placerat.
          </p>
        </div>
        <div>
          <h3 className="text-6xl text-gray-200 font-bold">2</h3>
          <p className="mt-4 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            efficitur, lectus et facilisis placerat.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Focus;
