"use client";

import { useState } from "react";
import LoadingAnimation from "./components/LoadingAnimation";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Work from "./components/Work";
import Team from "./components/Team";
import Marquee from "./components/Marquee";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollIndicator from "./components/ScrollIndicator";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Navbar always rendered so loading animation can read its logo position */}
      <Navbar />

      {loading && <LoadingAnimation onComplete={() => setLoading(false)} />}

      <div
        className={`transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        <CustomCursor />
        <ScrollIndicator />
        <SmoothScroll>
          <Hero />
          <Philosophy />
          <Work />
          <Team />
          <Marquee />
          <Contact />
          <Footer />
        </SmoothScroll>
      </div>
    </>
  );
}
