import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostHref, getPagePosts, getTotalPages, POSTS_PER_PAGE, getPublishedPosts } from "@/app/lib/blogPosts";
import { routeMetadata } from "@/app/lib/seoMetadata";

type PageProps = {
  params: Promise<{ page: string }>;
};

export async function generateStaticParams() {
  const total = getTotalPages();
  return Array.from({ length: total - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params;
  const pageNum = parseInt(page, 10);
  const total = getTotalPages();
  if (isNaN(pageNum) || pageNum < 2 || pageNum > total) return { title: "Not Found" };

  return routeMetadata({
    title: `Blog — Page ${pageNum} of ${total} | InOps`,
    description: "Practical guides on CLRA compliance, biometric attendance, contract labour management, and Earned Wage Access.",
    path: `/blog/page/${pageNum}`,
  });
}

export default async function BlogPaginatedPage({ params }: PageProps) {
  const { page } = await params;
  const pageNum = parseInt(page, 10);
  const total = getTotalPages();

  if (isNaN(pageNum) || pageNum < 2 || pageNum > total) notFound();

  const posts = getPagePosts(pageNum);
  const allPublished = getPublishedPosts();
  const totalCount = allPublished.length;

  const startIndex = (pageNum - 1) * POSTS_PER_PAGE + 1;
  const endIndex = Math.min(pageNum * POSTS_PER_PAGE, totalCount);

  return (
    <div className="min-h-screen bg-[#eef4f8] text-slate-950">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-700">Home</Link>
          <span aria-hidden> / </span>
          <Link href="/blog" className="hover:text-slate-700">Blog</Link>
          <span aria-hidden> / </span>
          <span aria-current="page">Page {pageNum}</span>
        </nav>

        <header className="mb-10">
          <h1 className="text-2xl font-bold text-slate-900">Blog — Page {pageNum}</h1>
          <p className="mt-2 text-sm text-slate-500">
            Showing articles {startIndex}–{endIndex} of {totalCount}
          </p>
        </header>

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
                <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/95 px-3 py-1 text-xs font-semibold text-[var(--inops-navy)] backdrop-blur-sm">
                  {post.category}
                </span>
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

        <nav aria-label="Blog pagination" className="mt-12 flex items-center justify-center gap-3">
          <Link
            href={pageNum === 2 ? "/blog" : `/blog/page/${pageNum - 1}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0l6 6m-6-6l6-6" />
            </svg>
            Previous
          </Link>
          <span className="text-sm text-slate-500">Page {pageNum} of {total}</span>
          {pageNum < total && (
            <Link
              href={`/blog/page/${pageNum + 1}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-[var(--inops-blue)] shadow-sm transition hover:border-[var(--inops-blue)] hover:bg-blue-50"
            >
              Next
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
              </svg>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
