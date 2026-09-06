import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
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

export default function FindYourVibe() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { media } = useContext(ShopContext);
  const vibeMedia = media.filter((item) => item.section === "vibe");

  const visibleVibeCategories = vibeMedia.map((item, index) => ({
    id: String(index + 1).padStart(2, "0"),
    title: item.title || `VIBE ${index + 1}`,
    desc: "Find your next fit.",
    icon: [Shirt, ShoppingBag, CircleDot, Circle, Shirt, ShoppingBag][index % 6],
    img: item.url,
  }));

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
            {visibleVibeCategories.length === 0 && (
              <p className="w-full py-16 text-center text-neutral-500">No vibe images available.</p>
            )}
            {[...visibleVibeCategories, ...visibleVibeCategories].map((cat, idx) => {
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
              DUDEDICE COMMUNITY
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
              JOIN THE
              <br />
              INNER CIRCLE
            </h2>
            <p className="text-white/60 text-sm leading-relaxed">
              Meet people who wear their attitude. Share your fit, discover new drops, and be part of the Dudedice community.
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
                <Tag size={14} /> Community Drops
              </div>
              <div className="flex items-center gap-2">
                <Gift size={14} /> Fit Stories
              </div>
              <div className="flex items-center gap-2">
                <Zap size={14} /> Member Access
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative w-full h-[400px] lg:h-[400px] overflow-hidden min-h-0 min-w-0">
            {vibeMedia[0]?.url && (
              <img
                src={vibeMedia[0].url}
                alt={vibeMedia[0].title || "Find Your Vibe"}
                className="block w-full h-full object-cover lg:absolute lg:inset-0"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}