import React, { useState } from "react";
import roots from "../url/Imports";
const Contact = () => {
  const [image, setImage] = useState(null);

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <>
        <div className="bg-[#0a0a0a]" >
            <roots.NavBar/>
        </div>
        
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] relative overflow-hidden text-white">
        
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tr from-green-400/30 to-transparent rounded-full blur-3xl"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-16 w-full px-6 md:px-20">
        {/* Left side - Image preview */}
        <div className="flex flex-col items-center justify-center w-full md:w-1/2">
          <div className="w-80 h-80 border border-gray-700 rounded-2xl flex items-center justify-center overflow-hidden bg-black/40 backdrop-blur-md">
            {image ? (
              <img
                src={image}
                alt="Uploaded Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <p className="text-gray-500 text-sm">No image uploaded</p>
            )}
          </div>

          <label className="mt-5 cursor-pointer">
            <span className="bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition">
              Upload Image
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Right side - Contact form */}
        <div className="w-full md:w-1/2 max-w-md">
          <h1 className="text-4xl font-bold mb-8 text-green-100">
            We’re here to help
          </h1>

          <form className="flex flex-col gap-4">
            <div>
              <label className="block text-sm mb-1 text-gray-300">Name</label>
              <input
                type="text"
                placeholder="e.g. John Smith"
                className="w-full p-3 rounded-lg bg-[#111] border border-gray-700 text-gray-200 focus:outline-none focus:border-green-400"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Email Address
              </label>
              <input
                type="email"
                placeholder="e.g. example@gmail.com"
                className="w-full p-3 rounded-lg bg-[#111] border border-gray-700 text-gray-200 focus:outline-none focus:border-green-400"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-gray-300">Message</label>
              <textarea
                placeholder="Let us know how we can help"
                rows="4"
                className="w-full p-3 rounded-lg bg-[#111] border border-gray-700 text-gray-200 focus:outline-none focus:border-green-400 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-4 bg-white text-black font-semibold py-3 rounded-full hover:bg-gray-200 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
        <roots.Footer/>
    </>
  );
};

export default Contact;
