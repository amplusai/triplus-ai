import SectionPage from "@/components/SectionPage";
import { getSectionByKey } from "@/lib/categories";

const section = getSectionByKey("shopping");

export const metadata = {
  title: `${section.label} | AI Insight Korea`,
  description: section.desc,
};

export default function Page({ searchParams }) {
  return <SectionPage section={section} searchParams={searchParams} />;
}
