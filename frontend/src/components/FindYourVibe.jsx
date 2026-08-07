import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Shirt,
  ShoppingBag,
  CircleDot,
  Circle,
  ArrowRight,
  Gem,
  Truck,
  RefreshCw,
  ShieldCheck,
  Headphones,
  Sparkles,
  Tag,
  Gift,
  Zap,
} from "lucide-react";

import t1 from "../assets/home/t1.jpeg";
import t2 from "../assets/home/t2.jpeg";
import t3 from "../assets/home/t3.jpeg";
import t4 from "../assets/home/black.jpeg";

const categories = [
  {
    id: "01",
    title: "CASUAL",
    desc: "Everyday comfort, effortless style.",
    icon: Shirt,
    img: t1,
  },
  {
    id: "02",
    title: "OVERSIZED",
    desc: "Room to move. Made to stand out.",
    icon: ShoppingBag,
    img: t2,
  },
  {
    id: "03",
    title: "STREETWEAR",
    desc: "Bold fits for bolder moves.",
    icon: CircleDot,
    img: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "MINIMAL",
    desc: "Clean looks. Timeless impact.",
    icon: Circle,
    img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "05",
    title: "UTILITY",
    desc: "Functional fits for every mission.",
    icon: Shirt,
    img: t3,
  },
];

export default function FindYourVibe() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubscribe = async () => {
    if (!email.trim()) {
      return alert("Please enter your email.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return alert("Please enter a valid email.");
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/subscribe`,
        {
          email,
        }
      );

      alert(data.message);

      setEmail("");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="max-w-[1500px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-900 mb-4">
            FIND YOUR VIBE
          </h1>
          <p className="text-neutral-500 text-base mb-4">
            Different moods. Different fits. Same attitude.
          </p>
          <div className="w-16 h-[2px] bg-neutral-900 mx-auto" />
        </div>

        {/* Category Cards - continuous right-to-left auto scroll */}
        <style>{`
          @keyframes scroll-left {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .marquee-track {
            animation: scroll-left 28s linear infinite;
          }
          .marquee-wrap:hover .marquee-track {
            animation-play-state: paused;
          }
          @media (max-width: 640px) {
            .marquee-track {
              animation-duration: 18s;
            }
          }
        `}</style>
        <div className="marquee-wrap overflow-hidden mb-8">
          <div className="marquee-track flex gap-4 w-max">
            {[...categories, ...categories].map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={`${cat.id}-${idx}`}
                  className="relative h-[420px] w-[240px] sm:w-[270px] rounded-2xl overflow-hidden group cursor-pointer shrink-0"
                >
                  {/* Background image */}
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    draggable={false}
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />

                  {/* Top number */}
                  <span className="absolute top-4 left-4 text-white/80 text-sm font-medium">
                    {cat.id}
                  </span>

                  {/* Top right icon */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white flex items-center justify-center">
                    <Icon size={16} strokeWidth={1.75} className="text-neutral-900" />
                  </div>

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <span className="block text-xs text-white/70 mb-1">{cat.id}</span>
                    <h3 className="text-xl font-extrabold tracking-tight mb-2">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-white/85 leading-snug mb-4">
                      {cat.desc}
                    </p>
                    <button
                      className="flex items-center gap-1 text-xs font-semibold tracking-wider"
                      onClick={() => navigate("/collection")}
                    >
                      SHOP NOW <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Newsletter / CTA */}
        <div className="bg-black rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1.4fr_0.9fr] items-stretch">
          {/* Left */}
          <div className="p-8 lg:p-10 flex flex-col justify-center min-w-0">
            <div className="flex items-center gap-2 text-white/70 text-xs font-semibold tracking-wider mb-4">
              <Sparkles size={14} />
              EXCLUSIVE FOR YOU
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
              GET 10% OFF
              <br />
              ON YOUR FIRST ORDER
            </h2>
            <p className="text-white/60 text-sm leading-relaxed">
              Join the Dudedice Club and be the first to know about new drops, offers & more.
            </p>
          </div>

          {/* Middle */}
          <div className="p-8 lg:p-10 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 min-w-0">
            <div className="flex gap-2 mb-5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-transparent border border-white/25 rounded-lg px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/50"
              />

              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="bg-white text-black text-xs font-bold tracking-wider px-6 rounded-lg hover:bg-neutral-200 transition-colors disabled:opacity-60"
              >
                {loading ? "JOINING..." : "JOIN NOW"}
              </button>
            </div>
            <div className="flex flex-wrap gap-6 text-white/70 text-xs">
              <div className="flex items-center gap-2">
                <Tag size={14} /> Exclusive Drops
              </div>
              <div className="flex items-center gap-2">
                <Gift size={14} /> Special Offers
              </div>
              <div className="flex items-center gap-2">
                <Zap size={14} /> Early Access
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative w-full h-[400px] lg:h-[400px] overflow-hidden min-h-0 min-w-0">
            <img
              src={t4}
              alt="Hoodie"
              className="block w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}