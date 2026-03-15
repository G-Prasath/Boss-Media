import { MessageCircle } from "lucide-react";
import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HeroBanner = () => {
  const containerRef = useRef(null);
  const sectionsRef = useRef([]);
  const dotsRef = useRef([]);
  const [showDots, setShowDots] = useState(true);

  const scrollToSection = (index) => {
    sectionsRef.current[index].scrollIntoView({ behavior: "smooth" });
    updateDots(index);
  };

  const updateDots = (index) => {
    dotsRef.current.forEach((dot, i) => {
      if (!dot) return;

      if (i === index) {
        dot.className =
          "w-3 h-3 rounded-full bg-white scale-150 transition-all duration-300";
      } else {
        dot.className =
          "w-3 h-3 rounded-full bg-white/20 hover:bg-white hover:scale-150 transition-all duration-300";
      }
    });
  };

  useEffect(() => {
    const container = containerRef.current;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const sectionHeight = window.innerHeight * 0.85;
      const index = Math.round(scrollTop / sectionHeight);

      updateDots(index);

      // Parallax image effect
      sectionsRef.current.forEach((section, i) => {
        const img = section?.querySelector("img");

        if (img) {
          const offset = (scrollTop - i * sectionHeight) * 0.3;
          img.style.transform = `translateY(${offset}px) scale(1.1)`;
        }
      });

      // Hide dots after last slide
      if (index >= sections.length - 1) {
        setShowDots(false);
      } else {
        setShowDots(true);
      }
    };

    container.addEventListener("scroll", handleScroll);
    updateDots(0);

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const sections = [
    {
      id: "01",
      title: "Modern Architecture",
      desc: "Exploring the intersection of form and function in contemporary design.",
      img: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba",
      bg: "bg-neutral-950",
    },
    {
      id: "02",
      title: "Urban Spaces",
      desc: "Creating environments that inspire and transform daily life.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
      bg: "bg-neutral-900",
      reverse: true,
    },
    {
      id: "03",
      title: "Interior Flow",
      desc: "Harmonizing space and light to create immersive experiences.",
      img: "https://images.unsplash.com/photo-1725544029738-b7c4d2656bfb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGJ1aWxkaW5nJTIwd29yZHxlbnwwfHwwfHx8MA%3D%3D",
      bg: "bg-neutral-950",
    },
  ];

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="h-[90vh] overflow-y-scroll scroll-smooth snap-y snap-mandatory no-scrollbar"
      >
        {sections.map((sec, index) => (
          <section
            key={index}
            ref={(el) => (sectionsRef.current[index] = el)}
            className={`h-[90vh] flex flex-col md:flex-row snap-start ${
              sec.reverse ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Image */}
            <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden group">
              <img
                src={sec.img}
                alt={sec.title}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/70 to-neutral-950/50 group-hover:opacity-0 transition-opacity duration-500"></div>
            </div>

            {/* Content */}
            <div
              className={`w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center p-8 ${sec.bg}`}
            >
              <div className="max-w-lg float-animation">
                <span className="text-neutral-400 tracking-wider text-sm font-mono">
                  {sec.id} / VISION
                </span>

                <h2 className="mt-4 text-4xl md:text-7xl font-bold leading-none bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
                  {sec.title}
                </h2>

                <p className="mt-6 text-neutral-400 text-lg leading-relaxed">
                  {sec.desc}
                </p>

                <Link   to="javascrip:;" class=" mt-5 relative cursor-pointer py-3 px-6 text-center font-barlow inline-flex justify-center text-base text-white rounded-lg border-solid transition-transform duration-300 ease-in-out group outline-offset-4 focus:outline focus:outline-2 focus:outline-white focus:outline-offset-4 overflow-hidden">
                  <MessageCircle className="mr-2" /> <span class="relative z-20"> Get in Touch</span>

                  <span class="absolute left-[-75%] top-0 h-full w-[50%] bg-white/20 rotate-12 z-10 blur-lg group-hover:left-[125%] transition-all duration-1000 ease-in-out"></span>

                  <span class="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#D4EDF9] absolute h-[20%] rounded-tl-lg border-l-2 border-t-2 top-0 left-0"></span>
                  <span class="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#D4EDF9] absolute group-hover:h-[90%] h-[60%] rounded-tr-lg border-r-2 border-t-2 top-0 right-0"></span>
                  <span class="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#D4EDF9] absolute h-[60%] group-hover:h-[90%] rounded-bl-lg border-l-2 border-b-2 left-0 bottom-0"></span>
                  <span class="w-1/2 drop-shadow-3xl transition-all duration-300 block border-[#D4EDF9] absolute h-[20%] rounded-br-lg border-r-2 border-b-2 right-0 bottom-0"></span>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Navigation Dots */}
      {showDots && (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
          {sections.map((_, i) => (
            <button
              key={i}
              ref={(el) => (dotsRef.current[i] = el)}
              onClick={() => scrollToSection(i)}
              className="w-3 h-3 rounded-full bg-white/20 hover:bg-white transition-all duration-300"
            ></button>
          ))}
        </div>
      )}
    </div>
  );
};

export default HeroBanner;
