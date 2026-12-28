"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import { CALCULATOR_TOOLS } from "@/data/calculators";

const NAV_LINKS = [
  { label: "Calculators", href: "/#calculators" },
  { label: "Jobs", href: "/jobs" },
  { label: "Preview", href: "/#preview" },
  { label: "Why PayCalcify", href: "/#why-paycalcify" },
  { label: "FAQ", href: "/#faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!mobileOpen) {
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const closeDrawer = () => setMobileOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[68px] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            aria-label="PayCalcify home"
          >
            <Image
              src="/paycalcify.png"
              alt="PayCalcify"
              width={829}
              height={226}
              loading="eager"
              className="h-9 w-auto object-contain sm:h-10 lg:h-11"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1F3A] focus:outline-none focus-visible:text-blue-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/#calculators"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Explore Tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B1F3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Right-Side Drawer + Dark Transparent Backdrop (outside backdrop-blur header) */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${
          mobileOpen
            ? "pointer-events-auto visible"
            : "pointer-events-none invisible"
        } transition-[visibility] duration-300`}
        aria-hidden={!mobileOpen}
      >
        {/* Overlay */}
        <div
          onClick={closeDrawer}
          className={`fixed inset-0 bg-[#0B1F3A]/55 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Right-Side Drawer Panel */}
        <aside
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
          className={`fixed right-0 top-0 flex h-dvh w-[min(86vw,340px)] flex-col overflow-x-hidden bg-white shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5">
            <Link
              href="/"
              onClick={closeDrawer}
              className="flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label="PayCalcify home"
            >
              <Image
                src="/paycalcify.png"
                alt="PayCalcify"
                width={829}
                height={226}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0B1F3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Drawer Body */}
          <div className="flex-1 overflow-y-auto px-4 py-5">
            <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Navigation
            </p>
            <nav aria-label="Mobile navigation" className="mt-2 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-blue-50/75 hover:text-[#2563EB]"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                All Calculators
              </p>
              <ul className="mt-2 flex flex-col gap-1">
                {CALCULATOR_TOOLS.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      href={tool.href || `/#${tool.id}`}
                      onClick={closeDrawer}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50/75 hover:text-[#2563EB]"
                    >
                      <span className="truncate">{tool.title}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Drawer Footer CTA */}
          <div className="shrink-0 border-t border-slate-100 bg-slate-50/70 p-4">
            <Link
              href="/#calculators"
              onClick={closeDrawer}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
            >
              Explore All 7 Calculators
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
