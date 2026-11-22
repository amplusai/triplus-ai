"use client";

import { useEffect, useState } from "react";

export default function TableOfContents() {
  const [headings, setHeadings] = useState([]);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll(".blog-content h2, .blog-content h3")
    );

    const items = elements.map((el, index) => {
      const id = el.id || `heading-${index}`;
      el.id = id;

      return {
        id,
        text: el.innerText,
        level: el.tagName,
      };
    });

    setHeadings(items);
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav className="mb-10 border-l-4 border-ink bg-gray-50 p-6">
      <p className="mb-4 text-xs font-black uppercase tracking-widest">
        목차
      </p>

      <ul className="space-y-3 text-sm text-gray-700">
        {headings.map((item) => (
          <li
            key={item.id}
            className={item.level === "H3" ? "ml-4" : ""}
          >
            <a href={`#${item.id}`} className="hover:text-brand hover:underline">
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
