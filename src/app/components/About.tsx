import { Check } from "lucide-react";
import React from "react";
import AskFrom from "./AskFrom";

const About = () => {
  return (
    <>
    <div className="max-w-7xl mx-auto py-12 px-4  flex flex-col md:flex-row gap-8 md:gap-10">
      
      {/* Left Section */}
      <div className="flex-1">
        <h3 className="text-blue-400 mb-2">About Clinic</h3>
        <h1 className="text-2xl md:text-5xl leading-tight">
          We are a recognized leader 
          in high-tech <br />ophthalmology services
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex-1 space-y-6">
        {[1, 2, 3].map((_, i) => (
          <div key={i} className="flex gap-4 items-start">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-500 shrink-0">
              <Check />
            </span>
            <p className="text-gray-600">
              Performing all operations and procedures at the highest
              professional level using the most modern methods.
            </p>
          </div>
        ))}
      </div>

    </div>
    <div className="mt-10">
        <AskFrom></AskFrom>
    </div>
    </>
    
  );
};

export default About;
