import { SectionHeader, StoryListing } from "@/components/SectionPage";
import { getExcerpt, getTitle } from "@/lib/postUtils";
import { getPosts } from "@/lib/wordpress";

export const metadata = {
  title: "전체 글 | AI Insight Korea",
  description: "AI Insight Korea의 모든 글 — 인사이트, 글로벌 비즈니스, AI 기술, 여행, 쇼핑.",
};

export default async function BlogPage({ searchParams }) {
  const { q = "", page } = (await searchParams) ?? {};
  const query = String(q).trim();
  const posts = await getPosts();

  const filtered = query
    ? posts.filter((post) =>
        `${getTitle(post)} ${getExcerpt(post, 1000)}`.toLowerCase().includes(query.toLowerCase())
      )
    : posts;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <SectionHeader
        eyebrow={query ? "Search" : "All Stories"}
        title={query ? `“${query}” 검색 결과` : "전체 글"}
        desc={query ? `${filtered.length}개의 글을 찾았습니다.` : undefined}
      />

      <form action="/blog" method="get" role="search" className="mt-6 flex max-w-xl gap-2">
        <label htmlFor="blog-search" className="sr-only">검색</label>
        <input
          id="blog-search"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="도쿄, 스마트팜, ChatGPT…"
          className="flex-1 border-2 border-ink px-4 py-2 outline-none focus:border-brand"
        />
        <button type="submit" className="bg-ink px-5 text-sm font-bold text-white hover:bg-brand">
          검색
        </button>
      </form>

      <StoryListing
        posts={filtered}
        basePath="/blog"
        page={Number(page) || 1}
        query={query ? { q: query } : {}}
        emptyText={query ? "검색 결과가 없습니다. 다른 검색어를 입력해 보세요." : undefined}
      />
    </main>
  );
}
