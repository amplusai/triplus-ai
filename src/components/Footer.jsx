import Link from "next/link";
import { SECTIONS } from "@/lib/categories";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2 text-white">
              <span className="grid h-8 w-8 place-items-center bg-brand text-sm font-black">AI</span>
              <span className="text-lg font-black tracking-tight">Insight Korea</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              경험에서 나온 인사이트, 기술로 만드는 미래. 산업 인사이트·글로벌 비즈니스·AI 기술·여행·쇼핑을 다룹니다.
            </p>
            <a href="mailto:contact@amplusai.com" className="mt-4 inline-block text-sm text-gray-400 hover:text-white">
              contact@amplusai.com
            </a>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">Sections</p>
            <ul className="space-y-2 text-sm">
              {SECTIONS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="hover:text-white">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">Site</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="hover:text-white">전체 글</Link></li>
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><a href="mailto:contact@amplusai.com" className="hover:text-white">제휴·기고 문의</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-6 text-gray-500">
          <p>일부 글에는 제휴 링크가 포함되어 있으며, 이를 통해 구매 시 일정 수수료를 받을 수 있습니다.</p>
          <p className="mt-1">© {new Date().getFullYear()} AI Insight Korea. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
