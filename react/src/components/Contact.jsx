import React from 'react'
import iphone from '../assets/iphone.jpg'

const Contact = () => {
  return (
    <div className="p-10">
      <h1 className="text-6xl text-[#BDBDBD] mb-10">Contact Us</h1>
      <div className="flex items-start justify-between gap-10">
        <div className="flex flex-col gap-4">
          <input type="text" placeholder="Name" className="bg-[#F3F3F3] w-[391px] h-[46px] px-3 rounded-md outline-none" />
          <input type="number" placeholder="Phone Number*" className="bg-[#F3F3F3] w-[391px] h-[46px] px-3 rounded-md outline-none" />
          <input type="email" placeholder="E-mail*" className="bg-[#F3F3F3] w-[391px] h-[46px] px-3 rounded-md outline-none" />
          <input type="text" placeholder="Interested In" className="bg-[#F3F3F3] w-[391px] h-[46px] px-3 rounded-md outline-none" />
          <input type="message" placeholder="Message*" className="bg-[#F3F3F3] w-[391px] h-[100px] px-3 rounded-md outline-none" />
          <button className='border cursor-pointer border-gray-400 px-6 py-2 text-gray-700 text-sm uppercase hover:bg-[#333333] hover:text-white transition-all duration-[500ms]'>Send Email →</button>
        </div>
        <div>
          <img src={iphone} className="w-[600px] h-[350px] object-cover rounded-lg" alt="iphone" />
        </div>
      </div>
    </div>
  )
}

export default Contact
