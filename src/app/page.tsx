"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Bestsellers from "@/components/Bestsellers";
import About from "@/components/About";
import Hours from "@/components/Hours";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Bestsellers />
      <About />
      <Hours />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
