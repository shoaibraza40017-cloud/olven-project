import React from "react";
import { assets } from "../assets/assets";
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { BsGlobe } from "react-icons/bs";

const contactInfo = [
  {
    icon: <MapPin className="text-[#79aa68] w-8 h-8 xl:w-10 xl:h-10" />,
    title: "Our Location",
    detail: "Sanghvi Evana, Lower Parel",
    style: "bg-black text-white",
  },
  {
    icon: <Phone className="text-[#79aa68] w-8 h-8 xl:w-10 xl:h-10" />,
    title: "Phone Number",
    detail: "8291236645",
    style: "bg-white text-gray-800 border border-gray-200",
  },
  {
    icon: <Mail className="text-[#79aa68] w-8 h-8 xl:w-10 xl:h-10" />,
    title: "Email Us",
    detail: "Support@domain.com",
    style: "bg-black text-white",
  },
  {
    icon: <BsGlobe className="text-[#79aa68] w-8 h-8 xl:w-10 xl:h-10" />,
    title: "Website",
    detail: "www.dudedice.com",
    style: "bg-white text-gray-800 border border-gray-200",
  },
];

const socialLinks = [
  { icon: <Facebook />, bg: "bg-blue-600" },
  { icon: <Twitter />, bg: "bg-sky-400" },
  { icon: <Instagram />, bg: "bg-pink-500" },
  { icon: <Linkedin />, bg: "bg-blue-800" },
];

const Contact = () => {
  return (
    <div>
      {/* Banner */}
      <div
        className="relative w-full h-[220px] md:h-[240px] xl:h-[300px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${assets.contact_img_new})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <h2 className="relative text-white text-3xl md:text-4xl font-semibold">Contact Us</h2>
      </div>

      {/* Contact Info */}
      <div className="px-6 sm:px-12 lg:px-32 xl:px-48 pt-8 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-2">
          Get In Touch With DudeDice
        </h2>
        <p className="text-gray-500 max-w-3xl mx-auto mt-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10 px-10 sm:px-0">
          {contactInfo.map((info, idx) => (
            <div key={idx} className={`${info.style} p-4 xl:p-6 rounded-xl shadow-md flex flex-col items-center cursor-pointer`}>
              {info.icon}
              <h3 className="text-lg font-medium mt-2">{info.title}</h3>
              <p className="text-sm mt-1">{info.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Map and Form Section */}
      <div className="flex flex-col md:flex-row gap-10 px-4 sm:px-[5vw] lg:px-[8vw] xl:px-[10vw] mt-20">
        {/* Map */}
        <div className="w-full md:w-1/2">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.191983759556!2d115.26036417505864!3d-8.518059888586757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd239f9255f7dd5%3A0x7c4f3e47f7031a6e!2sJl.%20Raya%20Ubud%20No.70%2C%20Ubud%2C%20Bali%2C%20Indonesia!5e0!3m2!1sen!2s!4v1710262912893"
            width="100%"
            height="100%"
            className="rounded-md shadow-md"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          />
        </div>

        {/* Form and Social */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          {/* Form */}
          {/* <div className="bg-white rounded-lg shadow-lg p-5">
            <h2 className="text-2xl font-semibold mb-4">Send a Message</h2>
            <form className="flex flex-col gap-3">
              <input type="text" placeholder="Your Name" className="p-2 border rounded" />
              <input type="email" placeholder="Your Email" className="p-2 border rounded" />
              <input type="number" placeholder="Your Phone Number" className="p-2 border rounded" />
              <textarea placeholder="Your Message" className="p-2 border rounded h-24" />
              <button type="submit" className="bg-red-900 text-white py-2 rounded-lg hover:bg-orange-600 transition">
                SEND MESSAGE
              </button>
            </form>
          </div> */}

          {/* Divider */}
          <hr className="border-t-2 border-gray-300" />

          {/* Social Links */}
          <div className="flex flex-col md:flex-row items-center gap-3">
            <h3 className="text-lg font-semibold">Follow Us:</h3>
            <div className="flex gap-4">
              {socialLinks.map((link, idx) => (
                <a key={idx} href="#" className={`${link.bg} text-white p-3 rounded-full`}>
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
