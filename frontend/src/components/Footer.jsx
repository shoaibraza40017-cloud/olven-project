import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGoogle, FaWhatsapp } from "react-icons/fa";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-10 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] mt-14 mb-16">
      <div className=" grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
        {/* Left - Brand Section */}
        <div>
          <h2 className="text-4xl font-bold flex items-center gap-2">
          <Link to='/'><img className='h-10 md:h-12 w-[120px] md:w-full' src={assets.footer_side}/></Link>
          </h2>
          <p className=" text-sm sm:text-xs xl:text-sm text-gray-200 mt-2">
            Dudedice is a premium menswear brand rooted in craftsmanship and originality.
            <br />
            We design and manufacture every piece in-house, ensuring top-tier quality and attention to detail. 
            <br /> <b>By Arif Qalbi</b>
          </p>
          <h3 className="text-lg font-semibold mt-4">Follow Us</h3>
          <div className="flex gap-3 mt-2">
            <a href="#" className="p-2 bg-blue-600 rounded-full"><FaFacebookF /></a>
            <a href="#" className="p-2 bg-sky-400 rounded-full"><FaTwitter /></a>
            <a href="#" className="p-2 bg-blue-800 rounded-full"><FaLinkedinIn /></a>
            <a href="#" className="p-2 bg-red-500 rounded-full"><FaGoogle /></a>
          </div>
        </div>

        {/* Middle - Information Links */}
        <div className=" flex flex-col lg:items-center ">
          <h3 className="text-lg font-semibold">INFORMATION</h3>
          <ul className="mt-3 space-y-1">
            <li><a href="/" className="text-gray-200 hover:text-white text-sm">Home</a></li>
            <li><a href="/about" className="text-gray-200 hover:text-white text-sm">About Us</a></li>
            <li><a href="/collection" className="text-gray-200 hover:text-white text-sm">Collections</a></li>
            <li><a href="/orders" className="text-gray-200 hover:text-white text-sm">Delivery</a></li>
            <li><a href="/contact" className="text-gray-200 hover:text-white text-sm">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className=" flex flex-col lg:items-center">
          <h3 className="text-lg font-semibold">CONTACT INFO</h3>
          <ul className="mt-3 space-y-1 xl:space-y-2 text-gray-300">
            <li className=" text-sm">📞 +91 90763 51320</li>
            <li className=" text-sm">📧 DudeDice25@gmail.com</li>
            <li className=" text-sm">📍 Sion, Mumbai, Maharashtra, India</li>
            <li className=" flex items-center gap-1 text-sm px-1"><FaWhatsapp color="green" /> +91 90763 51320</li>
          </ul>
        </div>

        {/* Recent Projects */}
        <div className=" hidden md:block">
          <h3 className="text-lg font-semibold">RECENT PRODUCTS</h3>
          <div className="grid grid-cols-3 gap-2 mt-3">
            <img src={assets.joggers_image} alt="Project" className="w-full h-[80px] md:h-[60px] xl:h-[80px] object-cover rounded-md" />
            <img src={assets.p_img27} alt="Project" className="w-full h-[80px] md:h-[60px] xl:h-[80px] object-cover rounded-md" />
            <img src={assets.p_img36} alt="Project" className="w-full h-[80px] md:h-[60px] xl:h-[80px] object-cover rounded-md" />
            <img src={assets.p_img48} alt="Project" className="w-full h-[80px] md:h-[60px] xl:h-[80px] object-cover rounded-md" />
            <img src={assets.p_img52} alt="Project" className="w-full h-[80px] md:h-[60px] xl:h-[80px] object-cover rounded-md" />
            <img src={assets.about_img} alt="Project" className="w-full h-[80px] md:h-[60px] xl:h-[80px] object-cover rounded-md" />
          </div>
        </div>
        
      </div>

      {/* Copyright Section */}
      <div className="text-center text-gray-200 text-sm mt-6 border-t border-gray-700 py-3">
        Copyright © 2025 <span className="text-[#79aa68]">DudeDice</span> All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
