
import React from "react";
import {assets} from "../assets/assets"; // Importing images from assets.js
import { FaLeaf, FaGem, FaLightbulb } from "react-icons/fa"; 
import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";

const About = () => {
  return (
    <div className="bg-gray-100 text-gray-900">
      {/* Hero Section */}
      <section
        className="relative h-[40vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${assets.about_img_neww})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold">Crafted with Passion, Worn with Confidence</h1>
          <p className="mt-4 text-lg md:text-xl">Elevating fashion with sustainability and style.</p>
        </div>
      </section>

      {/* About Story Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-8">Our Story</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <img src={assets.about_img_storytelling} alt="Our Journey" className="w-full h-[400px] rounded-lg shadow-lg" />
          <div>
            <p className="text-lg">
              Founded in 2020, our brand was built on a passion for timeless fashion and sustainable choices.
              From the beginning, we aimed to redefine fashion by blending elegance with ethical sourcing.
            </p>
            <p className="mt-4 text-lg">
              Today, our collections represent the fusion of comfort, aesthetics, and conscious living.
            </p>
          </div>
        </div>
      </section>

      {/* Founder’s Message */}
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto text-center px-6">
          <img src={assets.banner_image1} alt="Founder" className="w-24 h-24 mx-auto rounded-full mb-4" />
          <h3 className="text-2xl font-semibold">A Note from Our Founder</h3>
          <p className="mt-4 text-[17px] italic">
            "Fashion is more than clothing; it's an expression of identity and values. Our brand exists to inspire confidence and sustainability in every outfit."
          </p>
          <p className="mt-2 font-semibold">- [Founder’s Name]</p>
        </div>
      </section>

     
      



    </div>
  );
};

export default About;
