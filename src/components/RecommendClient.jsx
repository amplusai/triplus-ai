"use client";

import { useState } from "react";
import { getRecommendation } from "@/lib/recommend";

export default function RecommendClient() {
  const [keyword, setKeyword] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  const handleRecommend = () => {
    if (!keyword.trim()) return;
    setResult(getRecommendation(keyword));
    setShowResult(true);
  };

  return (
    <>
      <div className="mt-8 border-2 border-ink p-6 sm:p-8">
        <label className="mb-4 block text-xs font-black uppercase tracking-widest">
          여행 스타일 입력
        </label>

        <div className="flex flex-col gap-4 md:flex-row">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleRecommend()}
            type="text"
            placeholder="예: 도쿄 자유여행 3박4일 맛집 중심"
            className="flex-1 border-2 border-gray-300 px-4 py-3 outline-none placeholder:text-gray-400 focus:border-brand"
          />

          <button
            onClick={handleRecommend}
            className="bg-brand px-8 py-3 font-bold text-white hover:bg-brand-dark"
          >
            AI 추천 받기
          </button>
        </div>
      </div>

      {showResult && result && (
        <div className="mt-10">
          <p className="mb-6 text-sm text-gray-500">
            입력한 여행 스타일: <span className="font-bold text-ink">{keyword}</span>
          </p>

          <div className="grid gap-6 md:grid-cols-4">
            <ResultCard title="추천 도시" content={result.city} />
            <ResultCard title="추천 호텔" content={result.hotel} />
            <ResultCard title="추천 투어" content={result.tour} />
            <ResultCard title="추천 일정" content={result.schedule} />
          </div>
        </div>
      )}
    </>
  );
}

function ResultCard({ title, content }) {
  return (
    <div className="border-t-4 border-brand bg-gray-50 p-6">
      <h3 className="mb-3 text-lg font-black">{title}</h3>
      <p className="leading-7 text-gray-700">{content}</p>
    </div>
  );
}
