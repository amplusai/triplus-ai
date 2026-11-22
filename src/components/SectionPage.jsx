import Link from "next/link";
import { HeroStory, NumberedItem, StoryRow } from "@/components/Story";
import { SECTIONS } from "@/lib/categories";
import { getPosts } from "@/lib/wordpress";

const PER_PAGE = 12;

export function SectionHeader({ eyebrow, title, desc }) {
  return (
    <header className="border-b-4 border-ink pb-6 pt-10">
      {eyebrow && <p className="text-xs font-bold uppercase tracking-widest text-brand">{eyebrow}</p>}
      <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">{title}</h1>
      {desc && <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600">{desc}</p>}
    </header>
  );
}

function Pagination({ basePath, page, totalPages, query }) {
  if (totalPages <= 1) return null;

  const hrefFor = (p) => {
    const params = new URLSearchParams(query);
    if (p > 1) params.set("page", String(p));
    else params.delete("page");
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <nav className="mt-10 flex items-center justify-between text-sm font-bold" aria-label="페이지 이동">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className="border border-ink px-4 py-2 hover:bg-ink hover:text-white">← 이전</Link>
      ) : <span />}
      <span className="text-gray-500">{page} / {totalPages}</span>
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} className="border border-ink px-4 py-2 hover:bg-ink hover:text-white">다음 →</Link>
      ) : <span />}
    </nav>
  );
}

// 글 목록 + 사이드바. posts는 최신순.
export function StoryListing({ posts, basePath, page = 1, query = {}, sidebarPosts = [], emptyText }) {
  const totalPages = Math.max(1, Math.ceil(posts.length / PER_PAGE));
  const current = Math.min(Math.max(1, page), totalPages);
  const pagePosts = posts.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const [lead, ...rest] = pagePosts;

  return (
    <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div>
        {pagePosts.length === 0 ? (
          <p className="border border-dashed border-gray-300 px-6 py-16 text-center text-gray-500">
            {emptyText ?? "아직 등록된 글이 없습니다. 곧 업데이트됩니다."}
          </p>
        ) : (
          <>
            {current === 1 ? (
              <div className="border-b border-gray-200 pb-8">
                <HeroStory post={lead} />
              </div>
            ) : (
              <StoryRow post={lead} />
            )}
            {rest.map((post) => (
              <StoryRow key={post.id} post={post} />
            ))}
          </>
        )}
        <Pagination basePath={basePath} page={current} totalPages={totalPages} query={query} />
      </div>

      <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
        {sidebarPosts.length > 0 && (
          <section>
            <h2 className="border-b-2 border-ink pb-2 text-sm font-black uppercase tracking-widest">다른 섹션 최신 글</h2>
            <ol>
              {sidebarPosts.map((post, i) => (
                <NumberedItem key={post.id} post={post} index={i + 1} />
              ))}
            </ol>
          </section>
        )}
        <section>
          <h2 className="border-b-2 border-ink pb-2 text-sm font-black uppercase tracking-widest">Sections</h2>
          <ul className="mt-2">
            {SECTIONS.map((s) => (
              <li key={s.href} className="border-b border-gray-200 last:border-0">
                <Link href={s.href} className="flex items-center justify-between py-3 font-bold hover:text-brand">
                  {s.label}
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  );
}

// /insights, /ai, /travel 등 섹션 페이지 공통
export default async function SectionPage({ section, searchParams, children }) {
  const { page } = (await searchParams) ?? {};
  const [posts, allPosts] = await Promise.all([
    getPosts({ categoryId: section.id }),
    getPosts({ perPage: 20 }),
  ]);
  const sidebarPosts = allPosts.filter((p) => !p.categories?.includes(section.id)).slice(0, 5);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <SectionHeader eyebrow="Section" title={section.label} desc={section.desc} />
      {children}
      <StoryListing
        posts={posts}
        basePath={section.href}
        page={Number(page) || 1}
        sidebarPosts={sidebarPosts}
      />
    </main>
  );
}
