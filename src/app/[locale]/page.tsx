"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NewsTicker from "@/components/NewsTicker";
import Problem from "@/components/Problem";
import Capabilities from "@/components/Capabilities";
import HowItWorks from "@/components/HowItWorks";
import Innovation from "@/components/Innovation";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FadeIn>
        <NewsTicker />
      </FadeIn>
      <FadeIn>
        <Problem />
      </FadeIn>
      <FadeIn>
        <Capabilities />
      </FadeIn>
      <FadeIn>
        <HowItWorks />
      </FadeIn>
      <FadeIn>
        <Innovation />
      </FadeIn>
      <FadeIn>
        <Footer />
      </FadeIn>
    </>
  );
}
