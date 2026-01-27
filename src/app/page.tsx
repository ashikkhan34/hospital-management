import React from "react";
import Hero from "./components/Hero";
import Advantage from "./components/Advantage";
import About from "./components/About";
import Service from "./components/Service";

const page = () => {
  return (
    <div>
      <Hero></Hero>
      <Advantage></Advantage>
      <About></About>
      <Service></Service>
    </div>
  );
};

export default page;
