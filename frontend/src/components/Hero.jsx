import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <section className="mx-6 md:mx-12 lg:mx-20 my-5 border border-gray-500">
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Hero Left Side------------------------------------------------------------------------------------- */}
        <div className="w-full md:w-1/2 overflow-hidden">
          <img
            className="w-full h-full object-cover rounded-sm hover:scale-105 transition-transform duration-700"
            src={assets.hero_img}
            alt="ÉlanWear Hero"
          />
        </div>

        {/* Hero Left Side------------------------------------------------------------------------------------- */}
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <div className="text-[#2b2b2b] space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-[1px] bg-[#2b2b2b]" />
              <p className="uppercase tracking-widest text-xs font-medium text-gray-600">
                Our Bestseller
              </p>
            </div>

            <h1 className="font-playfair text-3xl md:text-4xl lg:text-6xl leading-tight">
              Wear Your Élan
            </h1>

            <p className="text-gray-600 text-sm md:text-base max-w-md">
              Effortless style crafted for modern everyday living.
            </p>

            <div className="flex items-center gap-3 cursor-pointer group w-fit">
              <p className="uppercase tracking-widest text-sm font-medium">
                Shop Now
              </p>
              <span className="w-10 h-[1px] bg-[#2b2b2b] group-hover:w-14 transition-all duration-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
