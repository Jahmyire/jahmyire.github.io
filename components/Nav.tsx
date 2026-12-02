"use client";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Personal", href: "#personal" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Close on Escape, and if the screen grows to desktop width while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    // Radius stays 28px (≈ half the closed height) so it reads as a pill closed and a rounded panel open.
    <nav className="fixed top-6 md:top-8 inset-x-8 z-50 text-white bg-brand-bg/40 backdrop-blur-xl backdrop-saturate-150 border border-white/10 rounded-[28px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_40px_rgba(0,0,0,0.35)]">
      <div className="pl-6 pr-4 md:pr-7 py-3.5 flex justify-between items-center gap-6">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="text-sm font-medium tracking-tighter uppercase nav-fade"
          style={{ animationDelay: "0.1s" }}
        >
          Jahmyire <span className="opacity-50">/ Portfolio</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex gap-10 text-sm font-medium">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link relative nav-fade"
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden relative w-8 h-8 -my-1 flex items-center justify-center nav-fade"
          style={{ animationDelay: "0.15s" }}
        >
          <span
            className={`absolute h-px w-5 bg-current transition-transform duration-300 ${
              open ? "rotate-45" : "-translate-y-[4px]"
            }`}
          />
          <span
            className={`absolute h-px w-5 bg-current transition-transform duration-300 ${
              open ? "-rotate-45" : "translate-y-[4px]"
            }`}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        id="mobile-menu"
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col px-6 pb-4 pt-1">
            {navLinks.map((link) => (
              <li key={link.label} className="border-t border-white/10">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-lg font-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
