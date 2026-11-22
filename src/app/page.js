import Link from "next/link";
import { HeadlineItem, HeroStory, NumberedItem, StoryCard, StoryRow } from "@/components/Story";
import { SECTIONS } from "@/lib/categories";
import { getPosts } from "@/lib/wordpress";

export const metadata = {
  title: "AI Insight Korea — 인사이트 · 비즈니스 · AI 기술 · 여행 · 쇼핑",
  description:
    "경험에서 나온 인사이트, 기술로 만드는 미래. 산업 인사이트, 글로벌 비즈니스, AI 기술, 여행, 쇼핑 콘텐츠를 제공합니다.",
};

function SectionHeading({ title, href }) {
  return (
    <div className="flex items-end justify-between border-b-4 border-ink pb-2">
      <h2 className="text-2xl font-black tracking-tight">{title}</h2>
      {href && (
        <Link href={href} className="text-sm font-bold text-brand hover:underline">
          더 보기 →
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const posts = await getPosts();

  if (posts.length === 0) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-24 text-center text-gray-500 sm:px-6">
        콘텐츠를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
      </main>
    );
  }

  const [hero, ...others] = posts;
  const headlines = others.slice(0, 4);
  const latest = others.slice(4, 14);

  // 섹션마다 최신 4개 (글이 있는 섹션만)
  const sectionBlocks = SECTIONS.map((section) => ({
    section,
    posts: posts.filter((p) => p.categories?.includes(section.id)).slice(0, 4),
  })).filter((b) => b.posts.length > 0);

  // 사이드바: 섹션별 가장 최근 글 1개씩
  const sectionPicks = sectionBlocks.map((b) => b.posts[0]);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      {/* 오늘의 섹션 바로가기 */}
      <nav className="flex gap-5 overflow-x-auto border-b border-gray-200 py-3 text-xs font-bold uppercase tracking-wider text-gray-500" aria-label="섹션">
        {SECTIONS.map((s) => (
          <Link key={s.href} href={s.href} className="shrink-0 hover:text-brand">
            {s.label}
          </Link>
        ))}
      </nav>

      {/* 헤드라인 */}
      <section className="grid gap-8 py-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]" aria-label="주요 기사">
        <HeroStory post={hero} />
        <div>
          <h2 className="mb-4 border-b-2 border-ink pb-2 text-sm font-black uppercase tracking-widest">Top Stories</h2>
          {headlines.map((post) => (
            <HeadlineItem key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* 최신 글 + 사이드바 */}
      <section className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <SectionHeading title="Latest" href="/blog" />
          {latest.map((post) => (
            <StoryRow key={post.id} post={post} />
          ))}
          <Link
            href="/blog"
            className="mt-8 block border-2 border-ink py-3 text-center text-sm font-black uppercase tracking-widest hover:bg-ink hover:text-white"
          >
            전체 글 보기
          </Link>
        </div>

        <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <section>
            <h2 className="border-b-2 border-ink pb-2 text-sm font-black uppercase tracking-widest">섹션별 새 글</h2>
            <ol>
              {sectionPicks.map((post, i) => (
                <NumberedItem key={post.id} post={post} index={i + 1} />
              ))}
            </ol>
          </section>

          <section className="bg-ink p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-300">About</p>
            <p className="mt-2 text-lg font-black leading-snug">경험에서 나온 인사이트,<br />기술로 만드는 미래</p>
            <p className="mt-3 text-sm leading-6 text-gray-300">
              현장에서 직접 부딪히며 얻은 산업·기술·여행 이야기를 전합니다.
            </p>
            <Link href="/about" className="mt-4 inline-block text-sm font-bold text-blue-300 hover:underline">
              더 알아보기 →
            </Link>
          </section>
        </aside>
      </section>

      {/* 섹션별 블록 */}
      {sectionBlocks.map(({ section, posts: sectionPosts }) => (
        <section key={section.href} className="mt-16" aria-label={section.label}>
          <SectionHeading title={section.label} href={section.href} />
          <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {sectionPosts.map((post) => (
              <StoryCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
