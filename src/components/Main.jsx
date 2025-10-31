import React from "react";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import Prices from "../sections/Prices";
import Contact from "../sections/Contact";
import Directions from "../sections/Directions";

export default function Main() {
  return (
    <div>
      <Hero />
      <Services />
      <Prices />
      <Contact />
      <Directions />
    </div>
  );
}
