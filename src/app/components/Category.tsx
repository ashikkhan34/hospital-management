"use client";
import { categories } from "@/data/CategoryData";
import { ArrowBigRightDash } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import React from "react";

const Category = () => {
  const router = useRouter();
  const pathname = usePathname(); // Current route path

  return (
    <div>
      <ul>
        {categories.map((category) => {
          const isActive = pathname === `/services/${category.id}`;
          return (
            <li
              key={category.id}
              onClick={() => router.push(`/services/${category.id}`)}
              className={`border border-gray-300 flex justify-between p-4 cursor-pointer transition
                ${isActive ? "bg-blue-50 text-blue-500" : "hover:shadow-lg"}`}
            >
              {category.name}{" "}
              <span>
                <ArrowBigRightDash />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Category;
