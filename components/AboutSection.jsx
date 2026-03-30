import { aboutInfo } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:items-center lg:px-8"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-amber-300/20 bg-white/5 p-3 shadow-[0_0_40px_rgba(212,175,55,0.1)]">
        <img
          src="/about-photo.jpeg"
          alt="Chamod Madhusanka luxury portrait"
          className="h-[560px] w-full rounded-[1.6rem] object-cover object-top"
        />
      </div>

      <div>
        <SectionTitle
          eyebrow={aboutInfo.eyebrow}
          title={aboutInfo.title}
          text={aboutInfo.text}
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {aboutInfo.highlights.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-zinc-300"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}