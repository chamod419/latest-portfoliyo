import { identityStrip } from "../data/portfolioData";

export default function IdentityStrip() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
      <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:grid-cols-4">
        {identityStrip.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-white/8 bg-black/20 px-4 py-4 text-sm text-zinc-300"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}