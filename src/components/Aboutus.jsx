import { Phone } from "lucide-react";
import React from "react";

const Aboutus = () => {
  return (
    <div className="px-4 sm:px-10 py-16 h-screen flex items-center">
      <div className="max-w-screen-xl max-lg:max-w-3xl mx-auto">
        <div className="grid lg:grid-cols-2 items-center gap-x-12 gap-y-16">
          <div className="max-lg:text-center">
            <h1 className="md:text-5xl text-4xl !leading-tight font-bold text-slate-900 mb-6">
              Experience Future of Dining with AI
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Discover a smarter way to order, crafted by artificial
              intelligence. From personalized menu suggestions to lightning-fast
              delivery, enjoy a dining experience designed just for you.
            </p>

            <div className="mt-12 flex items-center gap-4 flex-wrap max-lg:justify-center">
              {/* Call Button */}
              <button className="inline-flex items-center justify-center h-12 gap-2 px-6 text-sm font-medium tracking-wide text-white transition duration-300 rounded whitespace-nowrap bg-pink-500 hover:bg-pink-600 focus:bg-pink-700">
                <span>Call Now</span>
                <Phone size={16} />
              </button>

              {/* WhatsApp Button */}
              <button className="inline-flex items-center justify-center h-12 gap-2 px-6 text-sm font-medium tracking-wide transition duration-300 rounded whitespace-nowrap bg-pink-50 text-pink-500 hover:bg-pink-100 hover:text-pink-600">
                <span>WhatsApp Now</span>
                <Phone size={16} />
              </button>
            </div>
          </div>
          <div className="w-full aspect-[12/9]">
            <img
              src="https://readymadeui.com/images/ai-img1.webp"
              className="w-full h-full object-cover rounded-lg shadow-xl"
              alt="hero-img"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Aboutus;
