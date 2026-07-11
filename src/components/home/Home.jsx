import React from "react";
import Nav from "../layout/Nav";
import Header from "./Header";
import Categories from "./Categories";
import Professional from "./Professional";
import HowItWorks from "./HowItWorks";
import CTA from "./CTA";
import Footer from "../layout/Footer";

const Home = () => {
  return (
    <>
      <Nav />
      <Header />
      <Categories />
      <Professional />
      <HowItWorks />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;
