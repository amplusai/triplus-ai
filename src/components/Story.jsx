import Link from "next/link";
import StoryImage from "@/components/StoryImage";
import { getPostSection } from "@/lib/categories";
import { formatDate, getExcerpt, getFeaturedImage, getTitle } from "@/lib/postUtils";

function toStory(post) {
  return {
    href: `/blog/${post.slug}`,
    title: getTitle(post),
    excerpt: getExcerpt(post),
    image: getFeaturedImage(post),
    date: formatDate(post.date),
    section: getPostSection(post),
  };
}

function SectionLabel({ section, className = "" }) {
  if (!section) return null;
  return (
    <Link
      href={section.href}
      className={`relative z-10 text-xs font-bold uppercase tracking-wider text-brand hover:underline ${className}`}
    >
      {section.label}
    </Link>
  );
}

// 제목 링크가 카드 전체를 덮도록 (섹션 라벨은 별도 링크로 위에 올림)
function CoverLink({ href, children, className = "" }) {
  return (
    <Link href={href} className={`after:absolute after:inset-0 ${className}`}>
      {children}
    </Link>
  );
}

// 홈 최상단 대표 기사
export function HeroStory({ post }) {
  const s = toStory(post);
  return (
    <article className="group relative">
      <StoryImage src={s.image} alt={s.title} eager className="aspect-[16/9] w-full" />
      <div className="mt-4">
        <SectionLabel section={s.section} />
        <h2 className="mt-2 text-2xl font-black leading-tight tracking-tight sm:text-4xl">
          <CoverLink href={s.href} className="group-hover:text-brand">{s.title}</CoverLink>
        </h2>
        {s.excerpt && <p className="mt-3 text-base leading-7 text-gray-600">{s.excerpt}</p>}
        <p className="mt-3 text-xs text-gray-500">{s.date}</p>
      </div>
    </article>
  );
}

// 대표 기사 옆 헤드라인 (작은 썸네일 + 제목)
export function HeadlineItem({ post }) {
  const s = toStory(post);
  return (
    <article className="group relative flex gap-4 border-b border-gray-200 py-4 first:pt-0 last:border-0">
      <div className="min-w-0 flex-1">
        <SectionLabel section={s.section} />
        <h3 className="mt-1 text-[17px] font-bold leading-snug">
          <CoverLink href={s.href} className="group-hover:text-brand">{s.title}</CoverLink>
        </h3>
        <p className="mt-2 text-xs text-gray-500">{s.date}</p>
      </div>
      <StoryImage src={s.image} alt="" className="h-20 w-28 shrink-0" />
    </article>
  );
}

// 최신 글 목록 한 줄 (썸네일 + 제목 + 요약)
export function StoryRow({ post }) {
  const s = toStory(post);
  return (
    <article className="group relative flex gap-4 border-b border-gray-200 py-6 sm:gap-6">
      <StoryImage src={s.image} alt="" className="aspect-[4/3] w-28 shrink-0 sm:w-56" />
      <div className="min-w-0 flex-1">
        <SectionLabel section={s.section} />
        <h3 className="mt-1 text-lg font-bold leading-snug sm:text-xl">
          <CoverLink href={s.href} className="group-hover:text-brand">{s.title}</CoverLink>
        </h3>
        {s.excerpt && (
          <p className="mt-2 hidden text-sm leading-6 text-gray-600 sm:line-clamp-2">{s.excerpt}</p>
        )}
        <p className="mt-2 text-xs text-gray-500">{s.date}</p>
      </div>
    </article>
  );
}

// 섹션별 카드 (이미지 위, 제목 아래)
export function StoryCard({ post }) {
  const s = toStory(post);
  return (
    <article className="group relative">
      <StoryImage src={s.image} alt="" className="aspect-[3/2] w-full" />
      <h3 className="mt-3 text-base font-bold leading-snug">
        <CoverLink href={s.href} className="group-hover:text-brand">{s.title}</CoverLink>
      </h3>
      <p className="mt-2 text-xs text-gray-500">{s.date}</p>
    </article>
  );
}

// 사이드바용 번호 목록
export function NumberedItem({ post, index }) {
  const s = toStory(post);
  return (
    <li className="group relative flex gap-4 border-b border-gray-200 py-4 last:border-0">
      <span className="text-2xl font-black leading-none text-brand">{index}</span>
      <div className="min-w-0">
        <h3 className="text-[15px] font-bold leading-snug">
          <CoverLink href={s.href} className="group-hover:text-brand">{s.title}</CoverLink>
        </h3>
        <SectionLabel section={s.section} className="mt-1 inline-block" />
      </div>
    </li>
  );
}
