import React from "react";
import Hero from "../../Components/Hero/Hero";
import Features from "../../Components/Features/Feature";
import LatestQuotes from "../../Components/LatestQuotes/LatestQuotes";

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestQuotes />
      <Features />
    </div>
  );
};

export default Home;
