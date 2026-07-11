import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, Calendar, ArrowLeft, Info, AlertTriangle } from "lucide-react";
import { resources, getResourceBySlug, getFeaturedResource } from "@/data/resources";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { CLINIC, SITE } from "@/lib/constants";
import { formatDate, formatReadingTime } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return {};
  return {
    title: `${resource.title} | Little Minds Clinic`,
    description: resource.excerpt,
    alternates: { canonical: `${SITE.url}/resources/${slug}` },
    openGraph: {
      title: resource.title,
      description: resource.excerpt,
      url: `${SITE.url}/resources/${slug}`,
    },
  };
}

export default async function ResourceArticlePage({ params }: Props) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) notFound();

  const content = resource.content;
  const relatedResources = resources
    .filter((r) => r.slug !== slug && r.category === resource.category)
    .slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: resource.title,
    description: resource.excerpt,
    author: {
      "@type": "Person",
      name: CLINIC.doctor.name,
    },
    datePublished: resource.publishedDate,
    dateModified: resource.lastReviewed,
    publisher: {
      "@type": "Organization",
      name: CLINIC.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Page header */}
      <div className="bg-gradient-to-br from-[#FFF5F0] via-[#FFFDF9] to-[#F5FAF9] border-b border-[#DCE8E7] py-10 sm:py-14">
        <div className="container-clinic">
          <Breadcrumbs items={[{ label: "Resources", href: "/resources" }, { label: resource.title }]} />
          <div className="mt-5 max-w-3xl">
            <div className="flex items-center gap-3 flex-wrap mb-3">
              <span className="text-xs font-600 px-3 py-1 bg-[#DDF3F1] text-[#146C6E] rounded-full">
                {resource.category}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[#7A8D8E]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {formatReadingTime(resource.readingTime)}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[#7A8D8E]">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                Last reviewed: {formatDate(resource.lastReviewed)}
              </span>
            </div>
            <h1
              className="text-3xl sm:text-4xl font-800 text-[#163334] leading-tight"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              {resource.title}
            </h1>
            <p className="mt-3 text-base text-[#4F6465]">
              Written for educational purposes by the team at {CLINIC.name}
            </p>
          </div>
        </div>
      </div>

      {/* Article content */}
      <section className="py-12 sm:py-16 bg-[#FFFDF9] border-b border-[#DCE8E7]">
        <div className="container-clinic">
          <div className="grid lg:grid-cols-4 gap-10">
            {/* Main article */}
            <div className="lg:col-span-3">
              {/* Medical disclaimer */}
              <div className="flex gap-3 p-4 bg-[#F2F7FC] border border-[#BFD7D5]/40 rounded-xl mb-8">
                <Info className="w-5 h-5 text-[#146C6E] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-[#4F6465] leading-relaxed">
                  <strong className="text-[#163334]">Educational content:</strong> This article is for general information only and does not constitute medical advice. It has been prepared as sample portfolio content and must be reviewed by qualified medical professionals before real-world publication. Always consult a doctor for advice specific to your child.
                </p>
              </div>

              {content ? (
                <article className="prose-clinic" aria-label={resource.title}>
                  <p className="text-base sm:text-lg text-[#4F6465] leading-relaxed mb-6">
                    {content.introduction}
                  </p>

                  {/* Table of contents */}
                  <nav aria-label="Table of contents" className="mb-8 p-5 bg-[#DDF3F1]/40 border border-[#DCE8E7] rounded-xl">
                    <p className="text-sm font-700 text-[#163334] mb-3" style={{ fontFamily: "var(--font-jakarta)" }}>Contents</p>
                    <ol className="space-y-1.5" role="list">
                      {content.sections.map((section, i) => (
                        <li key={i}>
                          <a
                            href={`#section-${i}`}
                            className="text-sm text-[#146C6E] hover:text-[#0F595B] hover:underline transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#146C6E] rounded"
                          >
                            {section.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>

                  {content.sections.map((section, i) => (
                    <div key={i} id={`section-${i}`} className={section.isCallout ? `callout-${section.calloutType || 'info'} mb-6` : 'mb-8'}>
                      <h2 style={{ fontFamily: "var(--font-jakarta)" }}>{section.heading}</h2>
                      <p>{section.body}</p>
                    </div>
                  ))}
                </article>
              ) : (
                <div className="prose-clinic">
                  <p className="text-base text-[#4F6465] leading-relaxed">
                    {resource.excerpt}
                  </p>
                  <div className="p-6 bg-[#DDF3F1]/40 border border-[#DCE8E7] rounded-xl mt-6 text-center">
                    <p className="text-sm text-[#4F6465]">
                      Full article content for <em>{resource.title}</em> would appear here. This is a placeholder for portfolio demonstration purposes.
                    </p>
                  </div>
                </div>
              )}

              {/* Back link */}
              <div className="mt-10 pt-6 border-t border-[#DCE8E7]">
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 text-sm font-600 text-[#146C6E] hover:text-[#0F595B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to all resources
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1" aria-label="Article sidebar">
              <div className="space-y-5 sticky top-24">
                {/* CTA */}
                <div className="bg-gradient-to-br from-[#146C6E] to-[#0F595B] border border-[#0F595B] rounded-2xl p-5 text-white shadow-md">
                  <h3 className="text-sm font-700 mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>Have a concern?</h3>
                  <p className="text-xs text-white/75 leading-relaxed mb-4">If this article has raised questions about your child, we are here to help.</p>
                  <Link
                    href="/appointment"
                    className="block text-center px-4 py-2.5 bg-white text-[#146C6E] rounded-xl text-sm font-700 hover:bg-[#DDF3F1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Request Consultation
                  </Link>
                </div>

                {/* Emergency */}
                <div className="bg-[#FFF5F0] border border-[#F47C6C]/20 rounded-xl p-4">
                  <div className="flex gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#F47C6C] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs text-[#4F6465] leading-relaxed">
                      If your child requires urgent medical attention, contact emergency services (112) immediately.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Related articles */}
          {relatedResources.length > 0 && (
            <div className="mt-14">
              <h2 className="text-xl font-700 text-[#163334] mb-6" style={{ fontFamily: "var(--font-jakarta)" }}>Related Articles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {relatedResources.map((r, i) => (
                  <ResourceCard key={r.id} resource={r} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
