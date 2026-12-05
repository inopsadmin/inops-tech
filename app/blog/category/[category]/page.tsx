import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostHref, type BlogTabId } from "@/app/lib/blogPosts";
import { routeMetadata } from "@/app/lib/seoMetadata";

type CategorySlug = Exclude<BlogTabId, "all" | "glossary">;

const CATEGORY_META: Record<CategorySlug, { label: string; description: string }> = {
  ewa: {
    label: "Earned Wage Access",
    description: "Guides on on-demand pay, wage advance programs, and financial wellness for contract workers in India.",
  },
  clra: {
    label: "CLRA Compliance",
    description: "Practical articles on the Contract Labour (Regulation & Abolition) Act, registers, forms, and enforcement updates.",
  },
  biometric: {
    label: "Biometric Attendance",
    description: "Guides on face recognition, fingerprint devices, and biometric attendance systems for Indian factories.",
  },
  clms: {
    label: "Contract Labour Management",
    description: "Guides on CLMS software, contractor management, and workforce compliance for Indian manufacturers.",
  },
};

const VALID_SLUGS = new Set(Object.keys(CATEGORY_META));

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return Object.keys(CATEGORY_META).map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  if (!VALID_SLUGS.has(category)) return { title: "Not Found" };
  const meta = CATEGORY_META[category as CategorySlug];

  return routeMetadata({
    title: `${meta.label} Articles | InOps Blog`,
    description: meta.description,
    path: `/blog/category/${category}`,
  });
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { category } = await params;
  if (!VALID_SLUGS.has(category)) notFound();

  const slug = category as CategorySlug;
  const meta = CATEGORY_META[slug];

  const posts = [...blogPosts]
    .filter((p) => !p.hideFromListing && p.tab === slug)
    .sort((a, b) => b.dateIso.localeCompare(a.dateIso));

  return (
    <div className="min-h-screen bg-[#eef4f8] text-slate-950">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-700">Home</Link>
          <span aria-hidden> / </span>
          <Link href="/blog" className="hover:text-slate-700">Blog</Link>
          <span aria-hidden> / </span>
          <span aria-current="page">{meta.label}</span>
        </nav>

        <header className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--inops-blue)]">Category</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{meta.label}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{meta.description}</p>
        </header>

        {posts.length === 0 ? (
          <p className="text-slate-500">No articles published in this category yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-white bg-white shadow-[0_18px_55px_-36px_rgba(15,47,87,0.5)] ring-1 ring-slate-900/[0.04] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-40px_rgba(15,47,87,0.58)]"
              >
                <Link
                  href={getBlogPostHref(post.slug)}
                  className="relative block aspect-[16/10] overflow-hidden bg-slate-100"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.06]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--inops-navy)]/55 via-transparent to-transparent opacity-75" />
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                    <time dateTime={post.dateIso}>{post.date}</time>
                    <span className="text-slate-300" aria-hidden>·</span>
                    <span>{post.readMinutes} min read</span>
                  </div>
                  <h2 className="mt-4 text-base font-semibold text-slate-900">
                    <Link href={getBlogPostHref(post.slug)} className="transition-colors hover:text-[var(--inops-blue)]">
                      {post.h1 ?? post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 line-clamp-3 text-sm leading-7 text-slate-600">{post.description}</p>
                  <div className="mt-6">
                    <Link
                      href={getBlogPostHref(post.slug)}
                      className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-[var(--inops-blue)] transition hover:gap-3 hover:border-[var(--inops-blue)] hover:bg-blue-50 hover:text-[var(--brand-hover)]"
                    >
                      Continue reading
                      <span className="sr-only"> {post.h1 ?? post.title}</span>
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 border-t border-slate-200 pt-8">
          <Link
            href="/blog"
            className="text-sm font-semibold text-[var(--inops-blue)] transition hover:underline"
          >
            ← All articles
          </Link>
        </div>
      </div>
    </div>
  );
}
