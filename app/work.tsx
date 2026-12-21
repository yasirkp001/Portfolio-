import Image from "next/image";
import { SectionHeader } from "./components";
import { projects } from "./projects";

function PortfolioPreview() {
  return (
    <div aria-hidden="true" className="relative aspect-[1.6] overflow-hidden bg-[#e8e5df] text-black">
      <div className="absolute top-[13%] left-[7%] flex h-[74%] w-[76%] flex-col bg-white p-[4%] shadow-[0_16px_30px_-12px_#34281944]">
        <div className="flex gap-[1%]">
          {[1, 2, 3].map(dot => <span key={dot} className="aspect-square w-[1.4%] rounded-full bg-neutral-300" />)}
        </div>
        <div className="mt-auto mb-[3%] flex justify-between text-[1.8cqw] tracking-tight">
          <span>Muhammed Yasir KP</span><span>MERN Stack Developer</span>
        </div>
        <Image src="/portfolio.svg" alt="" width={2482} height={594} unoptimized className="w-full" />
      </div>
      <div className="absolute right-[7%] bottom-[8%] w-[24%] rotate-6 rounded-[3cqw] border-[.8cqw] bg-white p-[1.5%] shadow-xl">
        <div className="mx-auto mb-[12%] h-[.9cqw] w-1/3 rounded-full bg-black" />
        <Image src="/yasir-studio.png" alt="" width={260} height={260} className="w-full grayscale" />
        <div className="my-[10%] text-[2.6cqw] leading-[.95] tracking-[-.07em]">
          <b>Hello! I’m</b><br />Muhammed<br />Yasir KP.
        </div>
      </div>
    </div>
  );
}

function HiWoodPreview({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Visit HI WOOD in a new tab"
      className="group relative block aspect-[1.6] overflow-hidden bg-stone-900 text-white hover:no-underline">
      <Image src="/hiwood-hero.jpg" alt="" fill sizes="(max-width: 780px) 90vw, 53vw"
        className="object-cover object-[50%_40%] motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-between bg-linear-to-r from-black/75 to-black/5 p-[6%]">
        <div className="flex items-center justify-between">
          <Image src="/hiwood-logo.png" alt="" width={987} height={253} className="w-[21%] brightness-0 invert" />
          <span className="text-[4cqw]">↗</span>
        </div>
        <div className="text-[8cqw] leading-[.92] font-black tracking-[-.06em]">
          THE ART OF<br /><span className="text-[#a2d9ac]">PRECISION</span><br />TIMBER
        </div>
        <span className="text-[1.7cqw] tracking-[.16em]">PALAZHI, KERALA</span>
      </div>
    </a>
  );
}

function KlyroPreview({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Visit KLYRO in a new tab"
      className="group grid aspect-[1.6] grid-cols-2 overflow-hidden bg-[#f4f6f0] text-neutral-950 hover:no-underline">
      <div aria-hidden="true" className="flex flex-col justify-between py-[10%] pl-[11%]">
        <Image src="/klyro-logo.png" alt="" width={1254} height={1254} className="w-[34%]" />
        <div className="text-[6.7cqw] leading-[.98] font-bold tracking-[-.065em]">
          Everyday<br />Essentials,<br /><span className="text-[#005e23]">Made Smarter.</span>
        </div>
        <span className="text-[1.65cqw] font-medium tracking-[.1em]">SMART LIVING • BETTER CHOICES</span>
      </div>
      <div aria-hidden="true" className="relative overflow-hidden">
        <Image src="/klyro-hero.jpg" alt="" fill sizes="(max-width: 780px) 45vw, 27vw"
          className="object-cover object-[70%_center] motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
        <span className="absolute top-[8%] right-[10%] grid size-[7cqw] place-items-center rounded-full bg-white text-[4cqw]">↗</span>
      </div>
    </a>
  );
}

function UclosePreview({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Visit Uclose Co. in a new tab"
      className="group relative block aspect-[1.6] overflow-hidden bg-stone-900 text-white hover:no-underline">
      <Image src="/uclose-cover.jpg" alt="" fill sizes="(max-width: 780px) 90vw, 53vw"
        className="object-cover object-[50%_9%] motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-0 flex flex-col items-end justify-between bg-linear-to-l from-black/65 to-transparent to-60% p-[6%] text-right">
        <span className="text-[4cqw]">↗</span>
        <div>
          <div className="text-[8cqw] leading-none font-medium tracking-[-.075em]">Uclose Co.</div>
          <div className="mt-[2cqw] text-[2.4cqw] leading-tight tracking-tight">Timeless Wardrobe<br />Everyday Power.</div>
        </div>
      </div>
    </a>
  );
}

function BillingPreview({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Visit Hi Wood Billing in a new tab"
      className="group relative grid aspect-[1.6] place-items-center overflow-hidden bg-[#f3efe9] text-stone-900 hover:no-underline">
      <span aria-hidden="true" className="absolute top-[6%] right-[5%] text-[4cqw]">↗</span>
      <div aria-hidden="true" className="w-[46%] rounded-[2cqw] bg-white p-[4%] text-[1.9cqw] leading-tight shadow-[0_2cqw_5cqw_#48270815] motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105">
        <Image src="/billing-logo.png" alt="" width={1255} height={296} className="mx-auto w-[66%]" />
        <div className="my-[2cqw] text-center text-[2.2cqw] font-medium">Sign in to your account</div>
        {["Email", "Password"].map(label => (
          <div key={label} className="mb-[2cqw]">
            {label} <span className="text-red-600">*</span>
            <div className="mt-[.7cqw] h-[5cqw] rounded-[1cqw] border border-stone-200" />
          </div>
        ))}
        <div className="rounded-[1cqw] bg-red-600 py-[1.3cqw] text-center font-medium text-white">Sign in</div>
      </div>
    </a>
  );
}

function BycePreview({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Visit BYCE Gym in a new tab"
      className="group relative grid aspect-[1.6] place-items-center overflow-hidden bg-radial from-zinc-800 to-neutral-950 text-white hover:no-underline">
      <span aria-hidden="true" className="absolute top-[6%] right-[5%] text-[4cqw]">↗</span>
      <div aria-hidden="true" className="w-[51%] rounded-[3cqw] border border-white/10 bg-neutral-950 p-[4%] text-[1.9cqw] leading-tight shadow-xl motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105">
        <div className="mx-auto grid size-[8cqw] place-items-center rounded-[2cqw] bg-white text-neutral-950">
          <svg viewBox="0 0 32 32" className="w-3/4 -rotate-45" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M2 16h3m5 0h12m5 0h3M5 11v10m22-10v10" />
            <rect x="7" y="8" width="4" height="16" rx="1" />
            <rect x="21" y="8" width="4" height="16" rx="1" />
          </svg>
        </div>
        <div className="mt-[1.5cqw] text-center text-[4cqw] font-black tracking-tight">BYCE GYM</div>
        <div className="mb-[3cqw] text-center text-[1.45cqw] tracking-widest text-zinc-400">ENTER YOUR PHONE NUMBER TO CONTINUE</div>
        Mobile Number
        <div className="mt-[1cqw] rounded-[1cqw] border border-zinc-700 bg-zinc-900 p-[1.6cqw]">🇮🇳 +91 ⌄</div>
        <div className="mt-[2cqw] rounded-[1cqw] bg-white py-[1.6cqw] text-center font-semibold text-black">Sign In with Phone →</div>
      </div>
    </a>
  );
}

const previews = {
  hiwood: HiWoodPreview,
  klyro: KlyroPreview,
  uclose: UclosePreview,
  billing: BillingPreview,
  byce: BycePreview,
};

function LivePreview({ preview, href }: { preview: keyof typeof previews; href: string }) {
  const Preview = previews[preview];
  return <Preview href={href} />;
}

export function SelectedWork() {
  return (
    <section className="slide pb-[9vw]" id="work" aria-labelledby="work-heading">
      <SectionHeader label="02 / Work" />
      <h2 id="work-heading">Selected work.</h2>
      <div className="space-y-[6vw]">
        {projects.map((project, index) => (
          <article key={project.name} className="grid items-start gap-6 border-t pt-[clamp(20px,2vw,48px)] wide:grid-cols-[1.65fr_1fr] wide:gap-[5vw]">
            <div className="[container-type:inline-size]">
              {project.preview === "portfolio" ? <PortfolioPreview /> : typeof project.preview === "string" ? (
                project.live && <LivePreview preview={project.preview} href={project.live} />
              ) : (
                <Image src={project.preview.src} alt={project.preview.alt} width={1440} height={900}
                  sizes="(max-width: 780px) 90vw, 53vw" className="h-auto w-full" />
              )}
            </div>
            <div>
              <div className="mb-4 flex flex-wrap gap-x-3 gap-y-1 tracking-tight text-neutral-600">
                <span className="mr-auto font-semibold text-black">{String(index + 1).padStart(2, "0")}</span>
                {project.stack.map(tool => <span key={tool}>{tool}</span>)}
              </div>
              <h3 className="text-[clamp(32px,3.6vw,86px)] font-bold leading-none tracking-[-.065em]">{project.name}</h3>
              <p className="copy mt-4">{project.summary}</p>
              <details className="group my-6 border-y border-neutral-300">
                <summary className="flex cursor-pointer items-center justify-between py-4 font-medium">
                  Project details
                  <span aria-hidden="true" className="text-2xl leading-none group-open:rotate-45">+</span>
                </summary>
                <p className="copy pb-5">{project.details}</p>
              </details>
              <div className="flex flex-wrap gap-6 font-semibold underline underline-offset-4">
                {project.live && <a href={project.live} target={project.live.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer">{project.live === "#home" ? "View homepage ↑" : "Live site ↗"}</a>}
                {project.github && <a href={project.github}>GitHub ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
