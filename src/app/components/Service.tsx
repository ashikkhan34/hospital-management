"use client";

import { categories } from "@/data/CategoryData";
import { useRouter } from "next/navigation";
import { ComponentType, SVGProps } from "react";

const Service = () => {
  const router = useRouter();

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-blue-500 text-center mb-8 mt-12">
        Our Services
      </h1>

      <p className="text-2xl md:text-4xl text-center mb-10">
        We offer a whole range of treatments <br />
        for you, your family and friends.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 mx-4 gap-6">
        {categories.map((category) => {
          const Icon = category.icon as ComponentType<SVGProps<SVGSVGElement>>;

          return (
            <div
              key={category.id}
              onClick={() =>
                router.push(`/services/${category.id}`)
              }
              className="cursor-pointer border border-gray-300 p-6 rounded-lg hover:shadow-lg  transition text-center"
            >
              <Icon className="w-10 h-10 mx-auto mb-3 text-blue-600" />
              <h2 className="text-lg ">
                {category.name}
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Service;
