"use client";

import { useState, type FormEvent } from "react";
import { whatsappLink } from "./whatsapp";
import { contactDetails } from "./details";

const field = "mt-2 w-full rounded-none border-b border-black/40 bg-transparent py-3 text-[max(16px,1.45vw)] tracking-tight placeholder:text-neutral-500 focus:border-black focus:outline-offset-4";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const { whatsapp } = contactDetails;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    if (!name || !message) {
      setStatus("Please enter your name and a message.");
      return;
    }
    try {
      const url = whatsappLink(whatsapp, name, String(data.get("email")), message);
      window.location.assign(url);
    } catch {
      setStatus("WhatsApp couldn’t open. Please try again later.");
    }
  }

  return (
    <form className="flex flex-col gap-7" onSubmit={handleSubmit} onChange={() => setStatus("")}>
      <label>01 / Your name
        <input className={field} name="name" autoComplete="name" placeholder="Full name" required maxLength={100} />
      </label>
      <label>02 / Email
        <input className={field} type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
      </label>
      <label>03 / Message
        <textarea className={field} name="message" rows={4} placeholder="What would you like to discuss?" required maxLength={1500} />
      </label>
      <button className="flex cursor-pointer justify-between bg-[#181818] px-6 py-5 text-[max(18px,1.45vw)] font-medium tracking-tight text-white hover:bg-neutral-700" type="submit">
        Continue to WhatsApp <span aria-hidden="true">↗</span>
      </button>
      <p role="status" className="leading-normal text-neutral-600">
        {status || (whatsapp
          ? "Review your name, email and message in WhatsApp, then tap Send."
          : "Choose a chat in WhatsApp, then review your name, email and message before sending.")}
      </p>
    </form>
  );
}
