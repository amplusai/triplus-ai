"use client";

import { useState } from "react";

export default function ShareButtons({ title, slug }) {
  const [copied, setCopied] = useState(false);
  const url = `https://amplusai.com/blog/${slug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("링크를 복사하세요", url);
    }
  };

  const links = [
    { label: "X", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ];

  return (
    <div className="mt-14 flex flex-wrap items-center gap-2 border-t border-gray-200 pt-6">
      <span className="mr-2 text-xs font-black uppercase tracking-widest">공유</span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-gray-300 px-4 py-2 text-sm font-bold hover:border-ink"
        >
          {l.label}
        </a>
      ))}
      <button
        type="button"
        onClick={handleCopy}
        className="border border-gray-300 px-4 py-2 text-sm font-bold hover:border-ink"
      >
        {copied ? "복사됨 ✓" : "링크 복사"}
      </button>
    </div>
  );
}
