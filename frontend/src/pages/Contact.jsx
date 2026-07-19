import React, { useState } from "react";
import { assets } from "../assets/assets";
import { 
  MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, 
  Linkedin, Send, ChevronRight, CheckCircle, AlertCircle 
} from "lucide-react";
import { BsGlobe } from "react-icons/bs";

const contactInfo = [
  {
    icon: <MapPin className="text-white" />,
    title: "Visit Us",
    detail: "Sion, Mumbai, Maharashtra, India",
    subDetail: "Monday - Friday: 9AM - 8PM",
    style: "bg-gradient-to-br from-gray-900 to-black text-white",
  },
  {
    icon: <Phone className="text-white" />,
    title: "Call Us",
    detail: "+91 90763 51320",
    subDetail: "Toll Free: +91 90763 51320",
    style: "bg-white text-gray-800 border-2 border-gray-100",
  },
  {
    icon: <Mail className="text-black" />,
    title: "Email Us",
    detail: "dudedice25@gmail.com",
    subDetail: "dudedice25@gmail.com",
    style: "bg-gradient-to-br from-gray-900 to-black text-white",
  },
  {
    icon: <BsGlobe className="text-black" />,
    title: "Website",
    detail: "www.dudedice.com",
    subDetail: "Online Support 24/7",
    style: "bg-white text-gray-800 border-2 border-gray-100",
  },
];

const socialLinks = [
  { icon: <Facebook size={20} />, bg: "bg-[#1877F2]", name: "Facebook", link: "https://www.facebook.com/share/18kyo7SDsr/" },
  { icon: <Twitter size={20} />, bg: "bg-[#1DA1F2]", name: "Twitter", link: "https://x.com/Arifqalbi" },
  { icon: <Instagram size={20} />, bg: "bg-[#E4405F]", name: "Instagram", link: "https://www.instagram.com/dudedice_official?igsh=Nmgwd3h4eXR4eWc2" },
  { icon: <Linkedin size={20} />, bg: "bg-[#0A66C2]", name: "LinkedIn", link: "https://www.linkedin.com/in/arif-qalbi-6a7812394?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
];

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const res = await fetch(`${backendUrl}/api/contact/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (data.success) {
      setFormStatus({
        type: "success",
        message: data.message,
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      setFormStatus({
        type: "error",
        message: data.message,
      });
    }

  } catch (error) {
    setFormStatus({
      type: "error",
      message: "Something went wrong!",
    });
  }

  setIsSubmitting(false);
};

  return (
    <div className="min-h-screen bg-gradient-to-b mt-16 from-gray-50 to-white">
      {/* Hero Banner with Parallax Effect */}
      <div className="relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover mt-4 bg-center bg-fixed transform scale-105"
          style={{ 
            backgroundImage: `url(${assets.contact_img_new})`,
            filter: "brightness(0.7)"
          }}
        />
        <div className="absolute inset-0" />
        
        {/* Animated Wave Effect */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path 
              fill="white" 
              fillOpacity="1" 
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
          <span className="text-[#fff] font-semibold text-sm sm:text-base uppercase tracking-wider mb-2">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
            Contact <span className="text-gray-400">Us</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl text-center">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </div>

      {/* Floating Contact Cards */}
      <div className="relative -mt-16 sm:-mt-20 md:-mt-24 z-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className={`${info.style} rounded-2xl shadow-xl p-5 sm:p-6 md:p-7 
                  hover:shadow-2xl transition-all duration-300 hover:-translate-y-2
                  backdrop-blur-sm group cursor-pointer`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    {React.cloneElement(info.icon, { 
                      className: "w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-gray-500" 
                    })}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-semibold mb-1">{info.title}</h3>
                    <p className="text-sm sm:text-base font-medium break-words">{info.detail}</p>
                    <p className="text-xs sm:text-sm opacity-80 mt-1">{info.subDetail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
          
          {/* Left Column - Map & Info */}
          <div className="space-y-6 sm:space-y-8">
            {/* Map Container with Glass Effect */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 pointer-events-none" />
              <div className="h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px]">
                <iframe
                  title="Google Map - DudeDice Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.191983759556!2d115.26036417505864!3d-8.518059888586757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd239f9255f7dd5%3A0x7c4f3e47f7031a6e!2sJl.%20Raya%20Ubud%20No.70%2C%20Ubud%2C%20Bali%2C%20Indonesia!5e0!3m2!1sen!2s!4v1710262912893"
                  width="100%"
                  height="100%"
                  className="w-full h-full object-cover filter group-hover:scale-105 transition-transform duration-700"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
              
              {/* Map Overlay Info */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 sm:p-5 shadow-xl z-20">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-[#79aa68]/10 rounded-lg">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Visit Our Store</h4>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                      Sanghvi Evana, Lower Parel, Mumbai - 400013
                    </p>
                    <p className="text-xs text-[#fff] mt-2 font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Open today: 9AM - 8PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                <p className="text-2xl sm:text-3xl font-bold text-[#000]">24/7</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Support Available</p>
              </div>
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                <p className="text-2xl sm:text-3xl font-bold text-[#000]">15min</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Average Response</p>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-6 md:p-8 lg:p-10">
            {/* Form Header */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Send Message
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                Fill up the form and our team will get back to you within 24 hours.
              </p>
            </div>

            {/* Status Message */}
            {formStatus.message && (
              <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                formStatus.type === "success" 
                  ? "bg-green-50 text-green-700 border border-green-200" 
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}>
                {formStatus.type === "success" 
                  ? <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  : <AlertCircle className="w-5 h-5 flex-shrink-0" />
                }
                <p className="text-sm sm:text-base">{formStatus.message}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 sm:py-3.5 border border-gray-200 rounded-xl 
                      focus:ring-2 focus:ring-[#000] focus:border-transparent
                      transition-all duration-200 text-sm sm:text-base
                      hover:border-[#000]/50"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 sm:py-3.5 border border-gray-200 rounded-xl 
                      focus:ring-2 focus:ring-[#000] focus:border-transparent
                      transition-all duration-200 text-sm sm:text-base
                      hover:border-[#000]/50"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 sm:py-3.5 border border-gray-200 rounded-xl 
                    focus:ring-2 focus:ring-[#000] focus:border-transparent
                    transition-all duration-200 text-sm sm:text-base
                    hover:border-[#000]/50"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl 
                    focus:ring-2 focus:ring-[#000] focus:border-transparent
                    transition-all duration-200 text-sm sm:text-base
                    hover:border-[#000]/50 resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white 
                  py-3.5 sm:py-4 px-6 rounded-xl font-semibold text-sm sm:text-base
                  hover:from-black hover:to-black transition-all duration-300
                  disabled:opacity-70 disabled:cursor-not-allowed
                  flex items-center justify-center gap-2 group
                  shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Social Links */}
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-100">
              <p className="text-sm sm:text-base text-gray-600 mb-4 text-center sm:text-left">
                Connect with us on social media
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${social.bg} text-white p-3 sm:p-3.5 rounded-xl 
                      hover:scale-110 transition-transform duration-200 shadow-md
                      hover:shadow-lg relative group`}
                    aria-label={social.name}
                  >
                    {social.icon}
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 
                      bg-gray-900 text-white text-xs py-1 px-2 rounded 
                      opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Wave */}
      <div className="relative h-24 sm:h-32 overflow-hidden bg-gradient-to-t from-gray-50">
        <svg viewBox="0 0 1440 120" className="absolute bottom-0 w-full">
          <path 
            fill="#79aa68" 
            fillOpacity="0.1"
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          />
        </svg>
      </div>
    </div>
  );
};

export default Contact;