import Facilities from "@/components/sections/Facilities";
import Hero from "@/components/sections/Hero";
import News from "@/components/sections/News";
import Profile from "@/components/sections/Profile";
import RegistrationFlow from "@/components/sections/RegistrationFlow";
import SchoolUnits from "@/components/sections/SchoolUnits";
import VisionMission from "@/components/sections/VisionMission";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Navbar />
      <main>
        <Hero />
        <Profile />
        <VisionMission />
        <SchoolUnits />
        <Facilities />
        <News />
        <RegistrationFlow />
      </main>
      <Footer />
    </div>
  );
}
