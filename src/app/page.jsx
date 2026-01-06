import About from "@/components/About";
import Blogs from "@/components/Blogs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Skills from "@/components/Skills";
import Works from "@/components/Work";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <header className="BG1">
        <Navbar></Navbar>
      </header>
      <main>
        <Hero></Hero>
        <About></About>
        <Skills></Skills>
        <Works></Works>
        <Blogs></Blogs>
        <Contact></Contact>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </>
  );
}
