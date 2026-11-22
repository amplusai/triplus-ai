import Link from "next/link";
import SectionPage from "@/components/SectionPage";
import StoryImage from "@/components/StoryImage";
import { getSectionByKey } from "@/lib/categories";
import travelData from "@/lib/travelData";

const section = getSectionByKey("travel");

export const metadata = {
  title: "Travel | AI Insight Korea",
  description: section.desc,
};

function DestinationStrip() {
  const guides = Object.entries(travelData);
  return (
    <section className="mt-8" aria-labelledby="destinations">
      <div className="flex items-baseline justify-between">
        <h2 id="destinations" className="text-sm font-black uppercase tracking-widest">여행지 가이드</h2>
        <span className="text-xs text-gray-500">{guides.length}곳</span>
      </div>
      <ul className="-mx-4 mt-3 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {guides.map(([slug, g]) => (
          <li key={slug} className="w-40 shrink-0 snap-start">
            <Link href={`/travel/${slug}`} className="group block">
              <StoryImage src={g.image} alt="" className="aspect-[4/3] w-full" />
              <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-brand">{g.country}</p>
              <p className="text-sm font-bold leading-snug group-hover:text-brand">{g.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function TravelPage({ searchParams }) {
  return (
    <SectionPage section={section} searchParams={searchParams}>
      <DestinationStrip />
    </SectionPage>
  );
}
