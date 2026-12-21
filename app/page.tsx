import { SelectedWork } from "./work";
import { Portrait } from "./portrait";
import { Footer } from "./footer";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ExploreNav, SectionHeader } from "./components";

const skills = [
  "React interfaces",
  "REST APIs",
  "Data modeling",
  "Authentication",
  "Form validation",
  "Search & filters",
  "Dashboards",
  "API testing",
];

const steps = [
  ["01 / Goal", "Start with a task", "Let readers save an article for later."],
  ["02 / UI", "Design the save button", "Show when a save is pending or complete."],
  ["03 / Data", "Model a bookmark", "Pair a reader ID with an article ID."],
  ["04 / API", "Write the Express routes", "Let readers add, list and remove bookmarks."],
  ["05 / Access", "Check ownership", "Use the signed-in reader’s ID for each query."],
  ["06 / Storage", "Prevent duplicates", "Make each reader and article pair unique in MongoDB."],
  ["07 / Errors", "Handle a failed save", "Keep the article open and offer a retry."],
  ["08 / Tests", "Check the full flow", "Save, reload, remove and verify the list."],
] as const;

function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100svh-4rem)] min-[781px]:min-h-svh flex-col px-[5.83vw] pt-[7svh] pb-[9svh] text-[max(14px,1.14vw)] min-[781px]:pt-[min(7.8vh,4.75vw)] min-[781px]:pb-[min(14.6vh,8.86vw)]">
      <div className="mt-auto mb-[6vw] flex flex-col items-baseline justify-between gap-[1.4em] tracking-[-.035em] min-[781px]:mb-[2vw] min-[781px]:ml-[.18em] min-[781px]:flex-row">
        <p className="flex flex-wrap gap-[.4em] max-[781px]:text-[clamp(12px,3.8vw,15px)] min-[781px]:gap-[1em]">Muhammed Yasir KP <span>/</span> MERN Stack Developer</p>
        <nav aria-label="Portfolio" className="hidden min-[781px]:flex flex-wrap gap-x-[clamp(10px,3vw,24px)] gap-y-3 min-[781px]:gap-[max(1em,2vw)]">
          <a href="#about">About Me</a>
          <a href="#work">Work</a>
          <a href="#services">Skills</a>
          <a href="#tools">Stack</a>
          <a href="#experience">Process</a>
          <Link href="/contact">Contact ↗</Link>
        </nav>
      </div>
      <h1><Image src="/portfolio.svg" alt="Portfolio" width={2482} height={594} className="h-auto w-full" unoptimized preload /></h1>
    </section>
  );
}

function Introduction() {
  return (
    <section id="about" aria-labelledby="intro" className="min-h-svh px-[5.55vw] pt-[4vw] pb-[9vw] text-caption wide:pt-[.7vw] wide:pb-[9.9vw]">
      <SectionHeader label="01 / About Me" />
      <div className="my-[10vw] grid gap-[7vw] text-black wide:mt-[4.8vw] wide:mb-[6.25vw] wide:grid-cols-[31.62vw_1fr] wide:gap-x-[4.75vw] wide:gap-y-0">
        <Portrait />
        <h2 id="intro" className="-ml-[.075em] text-[9.3vw] leading-[.96] tracking-[-.075em] wide:text-[5.5vw]">
          <strong className="block tracking-[-.068em]">Hello! I’m</strong> Muhammed Yasir KP.
        </h2>
        <div className="copy mt-[2vw] space-y-[1.8em] self-end wide:max-w-[34vw]">
          <p>I’m a MERN stack developer. I enjoy following a single click from a React component through Node.js and Express to MongoDB and back.</p>
          <p>I pay close attention to what happens when a connection slows down. If you type a new search, the previous results shouldn’t overwrite it. If a save fails, you should be able to retry without losing your work.</p>
        </div>
      </div>
      <ExploreNav />
    </section>
  );
}

function Process() {
  return (
    <section className="slide desktop:px-[5.95vw] desktop:pt-[1vw] desktop:pb-[.45vw]" id="experience" aria-labelledby="experience-heading">
      <SectionHeader label="05 / Process" />
      <div className="desktop:grid desktop:grid-cols-[52.15vw_1fr]">
        <h2 id="experience-heading">How I build<br />a feature.</h2>
        <dl className="mb-[6vw] grid grid-cols-[max-content_1fr] items-baseline gap-x-[1.6em] gap-y-[max(20px,1.57vw)] tracking-[-.035em] text-[#666] desktop:mt-[6.9vw]">
          {steps.map(([step, title, detail]) => (
            <Fragment key={step}>
              <dt>{step}</dt>
              <dd className="text-[max(16px,1.18vw)] leading-[1.28] tracking-[-.02em]">
                <strong className="block text-[#303030]">{title}</strong>
                {detail}
              </dd>
            </Fragment>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
    <main>
      <Hero />
      <Introduction />
      <SelectedWork />
      <section className="slide" id="services" aria-labelledby="services-heading">
        <SectionHeader label="03 / Skills" />
        <h2 id="services-heading">What I build<br />with JavaScript.</h2>
        <p className="copy max-w-[max(38.55vw,32em)] text-black wide:ml-[1.6vw]">I build responsive web apps with searchable lists, forms and dashboards. I connect them to REST APIs that check permissions, validate input and store data in MongoDB.</p>
        <ul className="my-[9svh] grid grid-cols-2 gap-x-[.5em] gap-y-[4svh] text-[clamp(14px,4vw,22px)] font-bold wide:mt-[9vw] wide:mb-[5vw] wide:ml-[7.3vw] wide:w-[65.5vw] wide:grid-cols-4 wide:gap-x-0 wide:gap-y-[3.05vw] wide:text-center wide:text-[max(16px,1.4vw)]">
          {skills.map((skill, index) => (
            <li key={skill} className={index >= 4 ? "wide:translate-x-[55%]" : undefined}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="slide wide:pt-[.9vw]" id="tools" aria-labelledby="tools-heading">
        <SectionHeader label="04 / Stack" />
        <h2 id="tools-heading">My stack,<br />layer by layer.</h2>
        <p className="copy max-w-[max(43.7vw,37em)] text-[#484848] wide:ml-[1.6vw] [&_strong]:text-black">I use <strong>React</strong> to build the interface. When someone submits a form, an <strong>Express</strong> route running on <strong>Node.js</strong> checks the request and writes the data to <strong>MongoDB</strong>. React then shows the saved result or explains what needs fixing.</p>
      </section>
      <Process />
      <section className="slide desktop:px-[5.95vw] desktop:pt-[1vw] desktop:pb-[.45vw]" id="contents" aria-labelledby="contents-heading">
        <SectionHeader href="#home" label="Back to top ↑" />
        <h2 id="contents-heading" className="mb-[2.5vw] text-[11.8vw] wide:text-[8.15vw]">Explore my<br />portfolio.</h2>
        <ol className="mb-[4vw] w-full space-y-[1.26em] self-end text-[6.5vw] tracking-[-.085em] text-black wide:w-[59.4vw] wide:text-[2.4vw]">
          {[
            ["#about", "About me."],
            ["#work", "Selected work."],
            ["#services", "What I build."],
            ["#tools", "My tech stack."],
            ["#experience", "How I work."],
          ].map(([href, label], index) => (
            <li key={href} className="border-b-[max(1px,.105vw)]">
              <Link href={href} className="flex items-baseline justify-between pr-[.25em] pb-[.15em] pl-[.04em]">
                <span aria-hidden="true" className="font-bold text-[#1e1e1e]">{index + 1}</span>{label}
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
    <Footer />
    </>
  );
}
