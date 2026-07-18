import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import HeroSlide from "./HeroSlide";

const AUTO_PLAY_TIME = 5000;

export default function HeroSlider({ banners = [] }) {
  const sliderRef = useRef(null);

  const intervalRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const totalSlides = banners.length;

  /* =====================================
        DEBUG
  ===================================== */

  useEffect(() => {
  console.log("HeroSlider Props");
  console.log("Length:", banners.length);
  console.table(
    banners.map((b) => ({
      id: b._id,
      title: b.title,
    }))
  );
}, [banners]);
  /* =====================================
        MOVE SLIDE
  ===================================== */

  const goToSlide = useCallback(
    (index) => {
      if (!sliderRef.current) return;

      sliderRef.current.scrollTo({
        left: sliderRef.current.clientWidth * index,
        behavior: "smooth",
      });

      setCurrentIndex(index);

      console.log("Move To :", index);
    },
    []
  );

  /* =====================================
        AUTO PLAY
  ===================================== */

  useEffect(() => {
    if (totalSlides <= 1) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % totalSlides;

        sliderRef.current?.scrollTo({
          left: next * sliderRef.current.clientWidth,
          behavior: "smooth",
        });

        console.log("Auto Play :", next);

        return next;
      });
    }, AUTO_PLAY_TIME);

    return () => clearInterval(intervalRef.current);
  }, [totalSlides]);

  /* =====================================
        SCROLL SYNC
  ===================================== */

  const handleScroll = () => {
    if (!sliderRef.current) return;

    const width = sliderRef.current.clientWidth;

    const index = Math.round(
      sliderRef.current.scrollLeft / width
    );

    if (index !== currentIndex) {
      setCurrentIndex(index);

      console.log("Scroll Index :", index);
    }
  };

  /* =====================================
        WINDOW RESIZE
  ===================================== */

  useEffect(() => {
    const resize = () => {
      if (!sliderRef.current) return;

      sliderRef.current.scrollTo({
        left:
          currentIndex *
          sliderRef.current.clientWidth,
        behavior: "auto",
      });

      console.log(
        "Resize Width :",
        sliderRef.current.clientWidth
      );
    };

    window.addEventListener("resize", resize);

    return () =>
      window.removeEventListener(
        "resize",
        resize
      );
  }, [currentIndex]);

  /* =====================================
        NO DATA
  ===================================== */

  if (!totalSlides) {
    console.log("No Hero Banner");

    return null;
  }

  return (
    <section
      className="
      relative
      w-full

      h-[72vh]
      sm:h-[78vh]
      md:h-[85vh]
      lg:h-[90vh]
      xl:h-screen

      overflow-hidden
    "
    >
      {/* ================= Slider ================= */}

      <div
        ref={sliderRef}
        onScroll={handleScroll}
        className="
          flex
          w-full
          h-full

          overflow-x-auto

          snap-x
          snap-mandatory

          scroll-smooth

          scrollbar-hide
        "
      >
        {banners.map((banner, index) => (
          <HeroSlide
            key={banner._id}
            {...banner}
            index={index}
          />
        ))}
      </div>

      {/* ================= LEFT ================= */}

      {totalSlides > 1 && (
        <button
          onClick={() =>
            goToSlide(
              (currentIndex - 1 + totalSlides) %
                totalSlides
            )
          }
          className="
            hidden
            lg:flex

            absolute
            left-6
            top-1/2
            -translate-y-1/2

            z-30

            w-12
            h-12

            rounded-full

            bg-black/40
            text-white

            items-center
            justify-center

            hover:bg-black/60

            transition
          "
        >
          ❮
        </button>
      )}

      {/* ================= RIGHT ================= */}

      {totalSlides > 1 && (
        <button
          onClick={() =>
            goToSlide(
              (currentIndex + 1) %
                totalSlides
            )
          }
          className="
            hidden
            lg:flex

            absolute
            right-6
            top-1/2
            -translate-y-1/2

            z-30

            w-12
            h-12

            rounded-full

            bg-black/40
            text-white

            items-center
            justify-center

            hover:bg-black/60

            transition
          "
        >
          ❯
        </button>
      )}

      {/* ================= DOTS ================= */}

      {totalSlides > 1 && (
        <div
          className="
            absolute

            bottom-6

            left-1/2
            -translate-x-1/2

            flex

            gap-2

            z-30
          "
        >
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() =>
                goToSlide(index)
              }
              className={`
                rounded-full
                transition-all
                duration-300

                ${
                  currentIndex === index
                    ? "bg-white w-8 h-2"
                    : "bg-white/40 w-2 h-2"
                }
              `}
            />
          ))}
        </div>
      )}
    </section>
  );
}