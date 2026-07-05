import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Stats from "@/sections/Stats";
import Services from "@/sections/Services";
import WhyAkidev from "@/sections/WhyAkidev";
import OurTeam from "@/sections/OurTeam";
import Industries from "@/sections/Industries";
import Clients from "@/sections/Clients";
import Contact from "@/sections/Contact";
import CTA from "@/sections/CTA";
import Footer from "@/components/Footer";



export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <WhyAkidev />
      <OurTeam />
      <Industries />
      <Clients />
      <Contact />
      <CTA />
      <Footer />
      
      
    </>
  );
}