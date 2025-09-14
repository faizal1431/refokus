
import React from "react";
import Navbar from "./components/Navbar";
import Work from "./components/Work";
import Products from "./components/Products";
import Stripes from "./components/Stripes";
import Marquees from "./components/Marquees";
import Cards from "./components/Cards";
import LocomotiveScroll from "locomotive-scroll";
import Refokus from "./components/Refokus";

const App = () => {
  const locomotiveScroll = new LocomotiveScroll();
  return (
    <div className="w-full h-full bg-zinc-900">
      <Navbar />
      <Work />
      <Products />
      <Stripes />
      <Marquees />
      <Cards />
      <Refokus/>
      
    </div>
  );
};

export default App;

