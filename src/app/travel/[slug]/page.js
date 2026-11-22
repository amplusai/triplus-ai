import Link from "next/link";
import travelData from "@/lib/travelData";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = travelData[slug];

  return {
    title: data ? `${data.title} | AI Insight Korea` : "Travel | AI Insight Korea",
    description: data?.description || "AI Insight Korea 여행지 가이드입니다.",
  };
}

const partnerLinks = [
  { label: "호텔 예약하기", href: "https://www.trip.com/t/i9ciUFxglU2", primary: true },
  { label: "투어 보기", href: "https://affiliate.klook.com/redirect?aid=120107&aff_adid=1280570&k_site=https%3A%2F%2Fwww.klook.com%2F" },
  { label: "항공권 비교", href: "https://www.trip.com/t/i9ciUFxglU2" },
];

export default async function TravelDetailPage({ params }) {
  const { slug } = await params;
  const data = travelData[slug];

  if (!data) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-24 sm:px-6">
        <h1 className="text-3xl font-black">여행 정보를 찾을 수 없습니다.</h1>
        <Link href="/travel" className="mt-6 inline-block font-bold text-brand hover:underline">← Travel로</Link>
      </main>
    );
  }

  return (
    <main className="w-full">
      <header className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
        <Link href="/travel" className="text-xs font-bold uppercase tracking-widest text-brand hover:underline">
          Travel · {data.country}
        </Link>
        <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-5xl">{data.title}</h1>
        <p className="mt-4 text-lg leading-8 text-gray-600">{data.description}</p>
      </header>

      <div className="mx-auto mt-8 max-w-5xl sm:px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={data.image} alt={data.title} className="max-h-[520px] w-full object-cover" />
      </div>

      <section className="mx-auto mt-10 max-w-3xl px-4 sm:px-6">
        <dl className="divide-y divide-gray-200 border-y-2 border-ink">
          {data.points.map((point) => (
            <div key={point.label} className="grid gap-1 py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
              <dt className="text-sm font-black text-brand">{point.label}</dt>
              <dd className="leading-7 text-gray-800">{point.content}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {partnerLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={`px-6 py-3 text-center text-sm font-bold ${
                l.primary ? "bg-brand text-white hover:bg-brand-dark" : "border-2 border-ink hover:bg-ink hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
        <p className="mt-3 text-xs text-gray-500">위 링크는 제휴 링크로, 예약 시 일정 수수료를 받을 수 있습니다.</p>
      </section>
    </main>
  );
}
