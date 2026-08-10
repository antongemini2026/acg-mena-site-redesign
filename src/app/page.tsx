import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Beliefs from "@/components/Beliefs";
import Work from "@/components/Work";
import Method from "@/components/Method";
import Team from "@/components/Team";
import Offices from "@/components/Offices";
import Close from "@/components/Close";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Beliefs />
        <Work />
        <Method />
        <Team />
        <Offices />
        <Close />
      </main>
      <Footer />
    </>
  );
}
