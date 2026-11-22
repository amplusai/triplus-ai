"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SECTIONS } from "@/lib/categories";

const navItems = [...SECTIONS.map(({ href, label }) => ({ href, label })), { href: "/about", label: "About" }];

function SearchForm({ className = "", autoFocus = false }) {
  return (
    <form action="/blog" method="get" role="search" className={className}>
      <label className="sr-only" htmlFor="site-search">검색</label>
      <input
        id="site-search"
        name="q"
        type="search"
        autoFocus={autoFocus}
        placeholder="검색어 입력"
        className="w-full border-b-2 border-ink bg-transparent py-2 text-base outline-none placeholder:text-gray-400 focus:border-brand"
      />
    </form>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // 페이지 이동 시 메뉴·검색창 닫기
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="AI Insight Korea 홈">
          <span className="grid h-8 w-8 place-items-center bg-brand text-sm font-black text-white">AI</span>
          <span className="text-lg font-black tracking-tight">Insight Korea</span>
        </Link>

        <nav className="hidden flex-1 items-center gap-1 lg:flex" aria-label="주요 메뉴">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 text-[15px] font-bold transition ${
                isActive(item.href) ? "text-brand" : "text-ink hover:text-brand"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center hover:text-brand"
            aria-label="검색 열기"
            aria-expanded={searchOpen}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center hover:text-brand lg:hidden"
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-gray-200 bg-white">
          <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
            <SearchForm autoFocus />
          </div>
        </div>
      )}

      {menuOpen && (
        <nav className="border-t border-gray-200 bg-white lg:hidden" aria-label="모바일 메뉴">
          <ul className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-gray-100 last:border-0">
                <Link
                  href={item.href}
                  className={`block py-3 text-lg font-bold ${isActive(item.href) ? "text-brand" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
