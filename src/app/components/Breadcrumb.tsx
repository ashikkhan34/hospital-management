"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Breadcrumb = () => {
  const pathname = usePathname(); // Current route, e.g., /services/srv1
  const pathSegments = pathname.split("/").filter(Boolean); // Remove empty segments

  // Capitalize first letter
  const formatSegment = (segment: string) =>
    segment.charAt(0).toUpperCase() + segment.slice(1);

  return (
    <nav className="text-gray-600 text-sm mb-4">
      {pathSegments.length === 0 ? (
        <span>Home</span>
      ) : (
        <>
          <Link href="/" className="hover:underline">
            Home
          </Link>
          {" > "}
          {pathSegments.map((segment, index) => {
            const href = "/" + pathSegments.slice(0, index + 1).join("/");
            const isLast = index === pathSegments.length - 1;

            return isLast ? (
              <span key={index} className="font-semibold">
                {formatSegment(segment.replace(/-/g, " "))}
              </span>
            ) : (
              <React.Fragment key={index}>
                <Link href={href} className="hover:underline">
                  {formatSegment(segment.replace(/-/g, " "))}
                </Link>
                {" > "}
              </React.Fragment>
            );
          })}
        </>
      )}
    </nav>
  );
};

export default Breadcrumb;
