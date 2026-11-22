import Link from "next/link";
import { SECTIONS } from "@/lib/categories";

export const metadata = {
  title: "About | AI Insight Korea",
  description:
    "경험에서 나온 인사이트, 기술로 만드는 미래. AI Insight Korea는 산업 인사이트·글로벌 비즈니스·AI 기술·여행·쇼핑을 다루는 콘텐츠 플랫폼입니다.",
};

const principles = [
  {
    title: "현장 경험 기반",
    desc: "직접 여행하고, 사업을 추진하고, 기술을 개발하면서 얻은 경험을 콘텐츠로 만듭니다. 검색으로 모은 정보가 아닙니다.",
  },
  {
    title: "영역의 교차점",
    desc: "여행·비즈니스·기술·인사이트는 따로 존재하지 않습니다. 서로 연결되는 지점에서 새로운 가치가 만들어집니다.",
  },
  {
    title: "AI로 더 스마트하게",
    desc: "콘텐츠를 만드는 과정에도 AI를 활용합니다. 더 빠르고 정확하게, 더 유익한 정보를 전달하는 것이 목표입니다.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 sm:px-6">
      <header className="border-b-4 border-ink pb-10 pt-12">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">About AI Insight Korea</p>
        <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-6xl">
          경험에서 나온 인사이트,
          <br />
          <span className="text-brand">기술로 만드는 미래</span>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
          AI Insight Korea는 산업 인사이트·글로벌 비즈니스·AI 기술·여행·쇼핑을 한 곳에서 다루는 콘텐츠 플랫폼입니다.
          교과서가 아닌 현장에서 얻은 경험을 바탕으로, 실질적이고 신뢰할 수 있는 콘텐츠를 제공합니다.
        </p>
      </header>

      <section className="py-12">
        <h2 className="text-xs font-black uppercase tracking-widest">Our Mission</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {principles.map((item) => (
            <div key={item.title} className="border-t-2 border-ink pt-4">
              <h3 className="text-lg font-black">{item.title}</h3>
              <p className="mt-2 leading-7 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-xs font-black uppercase tracking-widest">What We Cover</h2>
        <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
          {SECTIONS.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="group grid gap-2 py-6 sm:grid-cols-[200px_1fr_auto] sm:items-center sm:gap-6">
                <span className="text-xl font-black group-hover:text-brand">{s.label}</span>
                <span className="leading-7 text-gray-600">{s.desc}</span>
                <span className="hidden font-bold text-brand sm:block" aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="my-12 bg-ink px-8 py-12 text-center text-white">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-300">Contact</p>
        <h2 className="mt-3 text-3xl font-black">함께 만들어 가요</h2>
        <p className="mt-3 text-gray-300">제휴, 기고, 협업 제안은 이메일로 연락 주세요.</p>
        <a
          href="mailto:contact@amplusai.com"
          className="mt-6 inline-block bg-white px-8 py-3 font-bold text-ink hover:bg-blue-100"
        >
          contact@amplusai.com
        </a>
      </section>
    </main>
  );
}
