import Link from "next/link";


export function SectionHeader({ label, href = "#contents" }: { label: string; href?: string }) {
  return (
    <header className="flex justify-between tracking-tight">
      <a href="#home">MERN Stack Developer</a>
      <Link href={href}>{label}</Link>
    </header>
  );
}

export function ExploreNav() {
  const links = [
    ["work", "Selected work"],
    ["services", "What I build"],
    ["tools", "My stack"],
    ["experience", "How I work"],
  ];
  return (
    <nav aria-label="Explore the portfolio"
      className="flex flex-wrap justify-between gap-[.65em] tracking-tight">
      {links.map(([id, label]) => (
        <a key={id} href={`#${id}`}>{label}</a>
      ))}
    </nav>
  );
}
