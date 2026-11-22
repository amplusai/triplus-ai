import Link from "next/link";
import { getPostBySlug, getRelatedPosts } from "@/lib/wordpress";
import { getPostSection } from "@/lib/categories";
import { formatDate, getExcerpt, getFeaturedImage, getReadingMinutes, getTitle } from "@/lib/postUtils";
import TableOfContents from "@/components/TableOfContents";
import ShareButtons from "@/components/ShareButtons";
import { StoryCard } from "@/components/Story";

function removeTocBlock(html) {
  const markers = ["ez-toc-container", "toc_container", "wp-block-table-of-contents", "rank-math-toc"];
  let result = html;

  for (const marker of markers) {
    const idx = result.indexOf(marker);
    if (idx === -1) continue;

    const divStart = result.lastIndexOf("<div", idx);
    if (divStart === -1) continue;

    let depth = 0;
    let i = divStart;
    while (i < result.length) {
      if (result.slice(i, i + 4) === "<div") {
        depth++;
        i += 4;
      } else if (result.slice(i, i + 6) === "</div>") {
        depth--;
        if (depth === 0) {
          result = result.slice(0, divStart) + result.slice(i + 6);
          break;
        }
        i += 6;
      } else {
        i++;
      }
    }
  }

  // nav 기반 TOC (wp-block-table-of-contents)
  result = result.replace(/<nav[^>]*class="[^"]*wp-block-table-of-contents[^"]*"[^>]*>[\s\S]*?<\/nav>/gi, "");

  return result;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return { title: "글을 찾을 수 없습니다 | AI Insight Korea" };

  const title = getTitle(post);
  const description = getExcerpt(post, 150);
  const image = getFeaturedImage(post);

  return {
    title: `${title} | AI Insight Korea`,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url: `/blog/${slug}`,
      ...(image && { images: [{ url: image }] }),
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-24 sm:px-6">
        <h1 className="text-3xl font-black">글을 찾을 수 없습니다.</h1>
        <Link href="/" className="mt-6 inline-block font-bold text-brand hover:underline">← 홈으로</Link>
      </main>
    );
  }

  const cleanContent = removeTocBlock(post.content.rendered)
    // lazy-load 플러그인이 data-src에 숨긴 실제 URL을 src로 복원
    .replace(/\sdata-lazy-src="([^"]+)"/gi, ' src="$1"')
    .replace(/\sdata-src="([^"]+)"/gi, ' src="$1"')
    // 복원 후 남은 base64 플레이스홀더 src 제거
    .replace(/\ssrc="data:image[^"]*"/gi, "");

  const title = getTitle(post);
  const section = getPostSection(post);
  const featuredImage = getFeaturedImage(post);
  const readingMinutes = getReadingMinutes(cleanContent);

  const relatedPosts = section ? await getRelatedPosts(section.id, slug) : [];

  return (
    <main className="w-full">
      <article>
        <header className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
          {section && (
            <Link href={section.href} className="text-xs font-bold uppercase tracking-widest text-brand hover:underline">
              {section.label}
            </Link>
          )}
          <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-5xl">{title}</h1>
          <div className="mt-5 flex items-center gap-3 border-b border-gray-200 pb-5 text-sm text-gray-500">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{readingMinutes}분 읽기</span>
          </div>
        </header>

        {featuredImage && (
          <div className="mx-auto mt-8 max-w-5xl sm:px-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={featuredImage} alt={title} className="max-h-[560px] w-full object-cover" />
          </div>
        )}

        <div className="mx-auto mt-10 max-w-3xl px-4 sm:px-6">
          <TableOfContents />

          <div
            className="blog-content prose prose-lg max-w-none
                       prose-headings:scroll-mt-24 prose-headings:font-black prose-headings:text-ink
                       prose-p:leading-8 prose-p:text-gray-800
                       prose-a:text-brand prose-strong:text-ink"
            dangerouslySetInnerHTML={{ __html: cleanContent }}
          />

          <ShareButtons title={title} slug={slug} />
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between border-b-4 border-ink pb-2">
            <h2 className="text-2xl font-black tracking-tight">{section.label} 관련 글</h2>
            <Link href={section.href} className="text-sm font-bold text-brand hover:underline">더 보기 →</Link>
          </div>
          <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {relatedPosts.map((related) => (
              <StoryCard key={related.id} post={related} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
