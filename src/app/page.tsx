"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NewsTicker from "@/components/NewsTicker";
import Problem from "@/components/Problem";
import Capabilities from "@/components/Capabilities";
import Stats from "@/components/Stats";
import Solutions from "@/components/Solutions";
import HowItWorks from "@/components/HowItWorks";
import Innovation from "@/components/Innovation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <NewsTicker />
      <Problem />
      <Capabilities />
      <Stats />
      <Solutions />
      <HowItWorks />
      <Innovation />
      <Footer />
    </>
  );
}
