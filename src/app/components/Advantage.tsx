import { ChartNetwork, Move3d, Newspaper, UserStar } from "lucide-react";
import React, { type ReactNode } from "react";

type AdvantageItem = {
  icon: ReactNode;
  title: string;
};

const advantages: AdvantageItem[] = [
  { icon: <Move3d />, title: "Best Practices" },
  { icon: <Newspaper />, title: "Experienced Staff" },
  { icon: <UserStar />, title: "Doctor experience" },
  { icon: <ChartNetwork />, title: "Thorough diagnosis" },
];

const Advantage = () => {
  return (
    <div className=" bg-white py-12">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-blue-400 font-semibold text-center ">
          Our Advantage
        </h3>
        <h1 className="text-2xl md:text-4xl text-gray-600 text-center">
          Good vision for many years
        </h1>

        <div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10 ">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="bg-blue-100 p-4 rounded-full mb-4">
                  {advantage.icon}
                </div>
                <span className="text-gray-600 ">{advantage.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Advantage;
