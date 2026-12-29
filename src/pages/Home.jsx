import Hero from "../components/Hero/Hero";
import Featured from "../components/Featured/Featured";
import WhyChoose from "../components/WhyChoose/WhyChoose";
import Stats from "../components/Stats/Stats";
import CTA from "../components/CTA/CTA";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <WhyChoose />
      <Stats />
      <Footer/>
    </>
  );
}
