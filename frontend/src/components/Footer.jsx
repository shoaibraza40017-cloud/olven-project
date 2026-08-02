import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram} from "react-icons/fa";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-10 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw]">
      <div className=" grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
        {/* Left - Brand Section */}
        <div>
          <h2 className="text-4xl font-bold flex items-center gap-2">
          <Link to='/'><img className='h-10 md:h-12 w-[120px] md:w-full' src={assets.footer_side}/></Link>
          </h2>
          <p className=" text-lg sm:text-sm xl:text-lg text-white mt-2">
            Dudedice is a premium menswear brand rooted in craftsmanship and originality.
            We design and manufacture every piece in-house, ensuring top-tier quality and attention to detail. 
            <br /> <b>By Arif Qalbi</b>
          </p>
          <h3 className="text-lg font-semibold mt-4">Follow Us</h3>
          <div className="flex gap-3 mt-2">
            <a href="https://www.facebook.com/share/18kyo7SDsr/" className="p-2 text-black bg-white rounded-full"><FaFacebookF /></a>
            <a href="https://x.com/Arifqalbi" className="p-2 text-black bg-white rounded-full"><FaTwitter /></a>
            <a href="https://www.linkedin.com/in/arif-qalbi-6a7812394?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="p-2 text-black bg-white rounded-full"><FaLinkedinIn /></a>
            <a href="https://www.instagram.com/dudedice_official?igsh=Nmgwd3h4eXR4eWc2" className="p-2 text-black bg-white rounded-full"><FaInstagram /></a>
          </div>
        </div>

        {/* Middle - Information Links */}
        <div className=" flex flex-col lg:items-center ">
          <h3 className="text-lg font-semibold">INFORMATION</h3>
          <ul className="mt-3 text-white text-lg space-y-1">
            <li><a href="/" >Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/collection">Collections</a></li>
            <li><a href="/orders">Delivery</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col lg:items-center">
  <h3 className="text-lg font-semibold text-white">CONTACT INFO</h3>

  <ul className="mt-4 space-y-3 text-lg text-gray-black">
    
    <li className="flex items-center gap-3 text-lg hover:text-white transition">
      <FaPhoneAlt className="text-white" />
      +91 90763 51320
    </li>

    <li className="flex items-center gap-3 text-lg hover:text-blck transition">
      <FaEnvelope className="text-white" />
      dudedice25@gmail.com
    </li>

    <li className="flex items-center gap-3 text-lg hover:text-white transition">
      <FaMapMarkerAlt className="text-white" />
      Sion, Mumbai, Maharashtra, India
    </li>

    <li className="flex items-center gap-3 text-lg hover:text-white transition">
      <FaWhatsapp className="text-white" />
      +91 90763 51320
    </li>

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
        Copyright © 2025 <span>DudeDice</span> All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
