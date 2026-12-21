import Link from "next/link";

export function Footer({ contact = false }: { contact?: boolean }) {
  return (
    <footer className="bg-[#181818] px-[5.55vw] pt-[clamp(24px,3vw,60px)] pb-[calc(5rem+env(safe-area-inset-bottom))] text-caption tracking-tight text-white">
      {!contact && (
        <Link href="/contact" className="group mb-[5vw] flex items-center justify-between border-b border-white/40 pb-[4vw] text-[16vw] font-bold leading-none tracking-[-.08em] hover:no-underline">
          Let’s talk.
          <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="6" className="size-[.63em] motion-safe:transition-transform group-hover:translate-x-[5%] group-hover:-translate-y-[5%]">
            <path d="M6 58 57 7M10 7h47v47"/>
          </svg>
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <Link href="/#home">© {new Date().getFullYear()} Muhammed Yasir KP</Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-[clamp(16px,3vw,64px)] gap-y-3">
          <Link href="/#about">About Me</Link>
          <Link href="/#work">Work</Link>
          <Link href="/#services">Skills</Link>
          <Link href="/#tools">Stack</Link>
          <Link href="/#experience">Process</Link>
          {contact ? <Link href="/">Portfolio ↗</Link> : <Link href="/contact">Contact</Link>}
        </nav>
        <a href={contact ? "#contact" : "#home"}>Back to top ↑</a>
      </div>
    </footer>
  );
}
