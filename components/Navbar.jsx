export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <div>
          <p className="text-lg font-semibold tracking-wide text-white">
            Chamod Madhusanka
          </p>
          <p className="text-sm text-zinc-400">Software Developer Portfolio</p>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          <a href="#about" className="transition hover:text-amber-300">
            About
          </a>
          <a href="#solutions" className="transition hover:text-amber-300">
            Solutions
          </a>
          <a href="#projects" className="transition hover:text-amber-300">
            Projects
          </a>
          <a href="#experience" className="transition hover:text-amber-300">
            Experience
          </a>
          <a href="#contact" className="transition hover:text-amber-300">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-sm font-medium text-amber-200 transition hover:bg-amber-300/20"
        >
          Hire Me
        </a>
      </div>
    </header>
  );
}