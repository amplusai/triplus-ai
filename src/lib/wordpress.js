const API_URL = "https://cms.amplusai.com/wp-json/wp/v2";

// 목록에 필요한 필드만 받아 응답 크기를 줄임 (Next.js 데이터 캐시 한도 2MB)
const LIST_FIELDS =
  "_embed=wp:featuredmedia&_fields=id,slug,date,modified,title,excerpt,categories,_links.wp:featuredmedia,_embedded";

// 최신 글 목록. categoryId를 주면 해당 카테고리 글만.
export async function getPosts({ categoryId, perPage = 100 } = {}) {
  const params = new URLSearchParams({ per_page: String(perPage) });
  if (categoryId) params.set("categories", String(categoryId));

  const res = await fetch(`${API_URL}/posts?${LIST_FIELDS}&${params}`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) return [];
  return res.json();
}

export async function getRelatedPosts(categoryId, excludeSlug) {
  const posts = await getPosts({ categoryId, perPage: 5 });
  return posts.filter((p) => p.slug !== excludeSlug).slice(0, 4);
}

export async function getPostBySlug(slug) {
  const res = await fetch(
    `${API_URL}/posts?slug=${encodeURIComponent(slug)}&_embed`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) return null;

  const posts = await res.json();
  return posts[0] || null;
}
