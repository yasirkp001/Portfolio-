import { contactDetails } from "./details";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "../footer";
import { ContactForm } from "./form";

export const metadata: Metadata = {
  title: "Contact — Muhammed Yasir KP",
  description: "Get in touch with Muhammed Yasir KP about web development projects, roles and collaborations.",
};

export default function ContactPage() {
  const { email, github, linkedin } = contactDetails;
  return (
    <>
      <main id="contact" className="flex-1 px-[5.55vw] py-[clamp(24px,3vw,60px)] text-caption">
        <header className="hidden min-[781px]:flex justify-between tracking-tight">
          <Link href="/">← Portfolio</Link>
          <Link href="/#about">Muhammed Yasir KP</Link>
        </header>
        <div className="my-[clamp(60px,8vw,160px)] grid gap-14 wide:grid-cols-[1fr_42%] wide:gap-[7vw]">
          <div>
            <h1 className="mb-[.35em] text-[19vw] font-bold leading-[.92] tracking-[-.08em] wide:text-[10.5vw]">Let’s talk.</h1>
            <p className="max-w-[34ch] text-[clamp(18px,1.65vw,34px)] leading-[1.3] tracking-tight">
              Have a project in mind or a role to discuss? Tell me what you’re building and where I can help.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 break-all underline underline-offset-4">
              {email && <a href={`mailto:${email}`}>{email}</a>}
              {github && <a href={github}>GitHub ↗</a>}
              {linkedin && <a href={linkedin}>LinkedIn ↗</a>}
            </div>
          </div>
          <ContactForm />
        </div>
      </main>
      <Footer contact />
    </>
  );
}
