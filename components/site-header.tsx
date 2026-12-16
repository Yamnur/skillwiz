"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <div aria-hidden="true" className="h-[72px] md:h-[96px]" />

      <header className="fixed inset-x-0 top-0 z-50 bg-[#00418d] text-white shadow-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-4 sm:px-6 md:h-[96px] lg:px-10 xl:px-12"
        >
          <Link
            href="/"
            aria-label="SkillKwiz home"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] focus-visible:ring-offset-2 focus-visible:ring-offset-[#00418d]"
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={160}
              height={64}
              priority
              className="h-auto w-[92px] object-contain sm:w-[104px] md:w-[112px] lg:w-[120px]"
            />
            <span className="text-lg font-bold tracking-tight text-white sm:text-xl md:text-[26px]">
              Skill<span className="text-[#f6c648]">Kwiz</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex lg:gap-2">
            {navigationLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`relative rounded-md px-3 py-2 text-sm font-medium outline-none transition-colors duration-200 hover:bg-white/10 hover:text-[#f6c648] focus-visible:ring-2 focus-visible:ring-[#f6c648] lg:px-4 lg:text-base ${
                  isActive(href)
                    ? "bg-white/10 text-[#f6c648]"
                    : "text-white"
                }`}
              >
                {label}
              </Link>
            ))}

            <div className="ml-2 flex items-center gap-2">
              <Link
                href="/services"
                onClick={closeMenu}
                className="rounded-md border border-white/70 px-4 py-2 text-sm font-semibold outline-none transition-colors duration-200 hover:bg-white hover:text-[#00418d] focus-visible:ring-2 focus-visible:ring-[#f6c648]"
              >
                Login
              </Link>
              <Link
                href="/services"
                onClick={closeMenu}
                className="rounded-md bg-[#f73e5d] px-4 py-2 text-sm font-semibold text-white outline-none transition-colors duration-200 hover:bg-[#dc2849] focus-visible:ring-2 focus-visible:ring-[#f6c648] focus-visible:ring-offset-2 focus-visible:ring-offset-[#00418d]"
              >
                Sign Up
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#f6c648] md:hidden"
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>

        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-white/15 bg-[#00418d] md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
              {navigationLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`rounded-md px-4 py-3 text-base font-medium outline-none transition-colors hover:bg-white/10 hover:text-[#f6c648] focus-visible:ring-2 focus-visible:ring-[#f6c648] ${
                    isActive(href)
                      ? "bg-white/10 text-[#f6c648]"
                      : "text-white"
                  }`}
                >
                  {label}
                </Link>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
                <Link
                  href="/services"
                  onClick={closeMenu}
                  className="rounded-md border border-white/70 px-4 py-3 text-center text-sm font-semibold outline-none transition-colors hover:bg-white hover:text-[#00418d] focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                >
                  Login
                </Link>
                <Link
                  href="/services"
                  onClick={closeMenu}
                  className="rounded-md bg-[#f73e5d] px-4 py-3 text-center text-sm font-semibold text-white outline-none transition-colors hover:bg-[#dc2849] focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
