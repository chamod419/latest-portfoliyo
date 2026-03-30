import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import IdentityStrip from "../components/IdentityStrip";
import AboutSection from "../components/AboutSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_26%),radial-gradient(circle_at_20%_20%,rgba(255,215,130,0.08),transparent_22%),linear-gradient(to_bottom,#050505,#0a0a0a,#050505)]" />

      <Navbar />
      <main>
        <Hero />
        <IdentityStrip />
        <AboutSection />
      </main>
    </div>
  );
}