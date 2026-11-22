import { getPosts } from "@/lib/wordpress";
import { SECTIONS } from "@/lib/categories";
import travelData from "@/lib/travelData";

export default async function sitemap() {
  const baseUrl = "https://amplusai.com";
  const posts = await getPosts();

  const staticPaths = ["", "/blog", "/about", "/recommend", ...SECTIONS.map((s) => s.href)];
  const staticUrls = staticPaths.map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date() }));

  const guideUrls = Object.keys(travelData).map((slug) => ({ url: `${baseUrl}/travel/${slug}` }));

  const blogUrls = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.modified),
  }));

  return [...staticUrls, ...guideUrls, ...blogUrls];
}
