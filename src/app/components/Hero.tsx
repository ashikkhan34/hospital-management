import React from "react";
import hero from "../../image/hero.webp";
import Image from "next/image";

const Hero = () => {
  return (
    <div className=" pt-20 text-center space-y-5 bg-linear-to-t from-blue-50 to-blue-100 ">
      <h1 className="text-3xl md:text-4xl lg:text-7xl text-blue-600 font-semibold">The face is a picture <br />of the mind with an eyes</h1>
      <h5 className="md:text-3xl text-blue-400">The face is a picture of the mind with an eyes</h5>
      <button className="px-6 py-3 bg-blue-600 cursor-pointer rounded-2xl hover:bg-blue-700">Learn More About Us</button>
      <Image src={hero} alt="hero image" className="mx-auto bg-cover mt-5 w-96 md:w-3xl rounded-3xl " />
    </div>
  );
};

export default Hero;
