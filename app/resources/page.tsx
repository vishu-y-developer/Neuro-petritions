"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { MedicalDisclaimer } from "@/components/ui/MedicalDisclaimer";
import { resources, resourceCategories, getFeaturedResource } from "@/data/resources";

export default function ResourcesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const featured = getFeaturedResource();

  const filtered = resources.filter((r) => {
    const matchesCategory = activeCategory === "All" || r.category === activeCategory;
    const matchesSearch =
      search === "" ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const nonFeatured = filtered.filter((r) => !r.featured);
  const showFeatured = featured && filtered.some((r) => r.featured);

  return (
    <>
      <PageHero
        badge="Parent Resources"
        title="Educational Resources for Families"
        subtitle="Clear, parent-friendly articles to help you understand neurological conditions, prepare for appointments, and support your child's journey."
        breadcrumbs={[{ label: "Resources" }]}
        variant="peach"
      />

      <section className="py-12 sm:py-16 bg-[#FFFDF9] border-b border-[#DCE8E7]">
        <div className="container-clinic">
          {/* Search and filter */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8D8E]" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 border border-[#DCE8E7] rounded-xl text-sm text-[#163334] placeholder:text-[#7A8D8E] focus:outline-none focus:ring-2 focus:ring-[#146C6E] focus:border-transparent bg-white shadow-sm"
                aria-label="Search resources"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7A8D8E] hover:text-[#4F6465]"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex gap-2 flex-wrap">
              {["All", ...resourceCategories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-600 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] ${
                    activeCategory === cat
                      ? "bg-[#146C6E] text-white border-[#146C6E] shadow-sm"
                      : "bg-white text-[#4F6465] border-[#DCE8E7] hover:border-[#146C6E]/40 hover:text-[#146C6E] shadow-sm"
                  }`}
                  aria-pressed={activeCategory === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mb-8">
            <MedicalDisclaimer text="Articles on this page are for educational purposes only. Content has been prepared as sample portfolio material and must be reviewed and verified by qualified medical professionals before real-world publication." />
          </div>

          {/* Featured */}
          {showFeatured && featured && (
            <div className="mb-8">
              <ResourceCard resource={featured} featured />
            </div>
          )}

          {/* Grid */}
          {nonFeatured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {nonFeatured.map((resource, index) => (
                <ResourceCard key={resource.id} resource={resource} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-14 h-14 bg-[#DDF3F1] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-[#146C6E]" />
              </div>
              <h3 className="text-base font-600 text-[#163334] mb-1" style={{ fontFamily: "var(--font-jakarta)" }}>No articles found</h3>
              <p className="text-sm text-[#4F6465]">
                Try a different search term or category.
              </p>
              <button
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="mt-3 text-sm font-600 text-[#146C6E] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Newsletter placeholder */}
          <div className="mt-14 bg-gradient-to-br from-[#FFF5F0] via-[#FFFDF9] to-[#EAF3FF] border border-[#DCE8E7] rounded-2xl p-8 text-center shadow-sm">
            <h3 className="text-xl font-700 text-[#163334] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>Stay informed</h3>
            <p className="text-sm text-[#4F6465] mb-5">
              Sign up to receive new parent guides and resources when they are published. No spam, unsubscribe at any time.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); alert("Newsletter subscription would be connected to a real service before deployment."); }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              aria-label="Newsletter signup"
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 border border-[#DCE8E7] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#146C6E] text-[#163334] bg-white shadow-sm"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#146C6E] text-white rounded-xl text-sm font-600 hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2 shadow-md hover:shadow-lg"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-[#7A8D8E] mt-3 italic">Newsletter backend not yet connected — demo only.</p>
          </div>
        </div>
      </section>
    </>
  );
}
