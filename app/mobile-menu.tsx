"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  ["/#home", "Home"],
  ["/#about", "About Me"],
  ["/#work", "Work"],
  ["/#services", "Skills"],
  ["/#tools", "Stack"],
  ["/#experience", "Process"],
  ["/contact", "Contact ↗"],
];

export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 781px)");
    const close = () => dialog.current?.close();
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between border-b border-black/10 bg-white px-[5.55vw] min-[781px]:hidden">
      <Link href="/#home" className="font-bold tracking-tight">Muhammed Yasir KP</Link>
      <button
        aria-label="Open menu"
        aria-controls="mobile-menu"
        aria-expanded={open}
        aria-haspopup="dialog"
        className="-mr-2 flex size-11 cursor-pointer items-center justify-center"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <svg width="26" height="24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M1 5h24M1 12h24M1 19h24" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label="Site navigation"
        className="fixed inset-x-0 top-0 bottom-auto m-0 max-h-dvh w-full max-w-none bg-white px-[5.55vw] pb-7 text-[#181818] backdrop:bg-black/35"
        onClose={() => setOpen(false)}
        onClick={event => {
          if (event.clientY > event.currentTarget.getBoundingClientRect().bottom) event.currentTarget.close();
        }}
      >
        <div className="flex h-16 items-center justify-between">
          <span className="font-bold tracking-tight">Muhammed Yasir KP</span>
          <button aria-label="Close menu" className="-mr-2 grid size-11 cursor-pointer place-items-center" onClick={() => dialog.current?.close()}>
            <svg width="24" height="24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 3l18 18M21 3 3 21" />
            </svg>
          </button>
        </div>
        <nav aria-label="Portfolio">
          {links.map(([href, label], index) => (
            <Link key={href} href={href} onClick={() => dialog.current?.close()}
              className="flex items-baseline gap-6 border-t border-black/15 py-3 text-[clamp(30px,8vw,46px)] font-bold tracking-[-.06em]">
              <span aria-hidden="true" className="text-xs font-normal tracking-normal text-neutral-500">0{index + 1}</span>
              {label}
            </Link>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
