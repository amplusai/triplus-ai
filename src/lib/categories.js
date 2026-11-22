// WordPress 카테고리 ID와 사이트 섹션 매핑 (cms.amplusai.com 기준)
export const SECTIONS = [
  {
    id: 28,
    key: "insights",
    label: "Insights",
    href: "/insights",
    desc: "AI 산업 동향, 에너지 시장, 글로벌 경제를 현장 관점에서 분석하고 해설합니다.",
  },
  {
    id: 30,
    key: "business",
    label: "Global Business",
    href: "/business",
    desc: "필리핀 ODA, 스마트팜, 재생에너지, 해외진출까지 현장 경험 기반의 비즈니스 이야기.",
  },
  {
    id: 27,
    key: "ai",
    label: "AI & Tech",
    href: "/ai",
    desc: "Vision AI, LLM, Smart Factory 등 실제 프로젝트에서 얻은 기술 경험을 공유합니다.",
  },
  {
    id: 25,
    key: "travel",
    label: "Travel",
    href: "/travel",
    desc: "직접 다녀온 여행지 가이드와 항공권·호텔·투어 등 실전 여행 정보.",
  },
  {
    id: 31,
    key: "shopping",
    label: "Shopping",
    href: "/shopping",
    desc: "직접 써보고 고른 상품 리뷰와 추천.",
  },
];

const byId = new Map(SECTIONS.map((s) => [s.id, s]));

export function getSectionByKey(key) {
  return SECTIONS.find((s) => s.key === key);
}

// 글이 속한 첫 번째 섹션 (없으면 null)
export function getPostSection(post) {
  for (const id of post?.categories ?? []) {
    if (byId.has(id)) return byId.get(id);
  }
  return null;
}
