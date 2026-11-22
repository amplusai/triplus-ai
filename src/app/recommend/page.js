import RecommendClient from "@/components/RecommendClient";
import { SectionHeader } from "@/components/SectionPage";

export const metadata = {
  title: "AI Recommend | AI Insight Korea",
  description: "AI에게 원하는 여행 스타일을 입력하고 맞춤 여행 추천을 받아보세요.",
};

const steps = [
  { title: "여행 입력", desc: "목적지, 기간, 예산, 취향을 자유롭게 입력합니다." },
  { title: "AI 분석", desc: "입력 내용을 기반으로 여행 스타일과 추천 조건을 분석합니다." },
  { title: "맞춤 추천", desc: "항공권, 호텔, 투어, 여행 콘텐츠를 맞춤형으로 추천합니다." },
];

export default function RecommendPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      <SectionHeader
        eyebrow="AI Recommend"
        title="AI 여행 추천 받기"
        desc="원하는 여행 스타일을 입력하면 AI가 여행지, 일정, 호텔, 투어 콘텐츠를 추천합니다."
      />

      <RecommendClient />

      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t-2 border-ink pt-4">
            <p className="text-xs font-black text-brand">STEP 0{i + 1}</p>
            <h3 className="mt-1 text-xl font-black">{s.title}</h3>
            <p className="mt-2 leading-7 text-gray-600">{s.desc}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
