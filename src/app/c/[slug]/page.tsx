import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { appsIn, categories, categoryBySlug, lowerName } from "@/data/apps";
import { CommandBlock } from "@/components/CommandBlock";
import { Icon } from "@/components/Icon";
import { AppList } from "@/components/AppRow";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/c/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryBySlug.get(slug);
  if (!c) return {};
  return { title: `Best ${lowerName(c)} for Mac`, description: c.blurb };
}

export default async function CategoryPage({ params }: PageProps<"/c/[slug]">) {
  const { slug } = await params;
  const category = categoryBySlug.get(slug);
  if (!category) notFound();
  const items = appsIn(slug);

  return (
    <div className="page">
      <Link href="/" className="back">
        <Icon name="arrow" size={14} className="flip" />
        Home
      </Link>
      <header className="page-head">
        <h1 className="page-title">{category.name}</h1>
        <p className="page-blurb">
          {category.blurb} {items.length} to choose from.
        </p>
      </header>
      <div className="split">
        <div className="split-main">
          <AppList apps={items} />
        </div>
        <aside className="split-side">
          <CommandBlock compact />
        </aside>
      </div>
      <nav className="chips" aria-label="Other categories">
        {categories
          .filter((c) => c.slug !== slug)
          .map((c) => (
            <Link key={c.slug} href={`/c/${c.slug}`} className="chip">
              {c.name}
            </Link>
          ))}
      </nav>
    </div>
  );
}
