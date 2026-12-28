"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import GroupTitle from "./GroupTitle";
import {
  communityGroups,
  type Business,
  type CommunityGroup,
} from "./community-data";

/** Lowercase without accents, so "ceramica" finds "Cerâmica". */
const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

const categoriesOf = (business: Business) => [
  business.category,
  ...(business.secondaryCategories ?? []),
];

const matchesQuery = (business: Business, query: string) => {
  const text = fold(
    [business.name, business.website ?? "", ...categoriesOf(business)].join(
      " ",
    ),
  );
  return fold(query)
    .split(/\s+/)
    .every((word) => text.includes(word));
};

const displayUrl = (website: string) => website.replace(/\/$/, "");

const focusRing =
  "outline-offset-4 focus-visible:outline-2 focus-visible:outline-yellow";

function BusinessCard({ business }: { business: Business }) {
  const content = (
    <>
      <div className="flex flex-col items-start gap-2 font-DMSans text-[11px] font-medium leading-tight tracking-wider">
        <span className="rounded-lg bg-yellow px-2 py-1 text-neutral-950">
          {business.category}
        </span>
        {business.secondaryCategories?.map((category) => (
          <span
            key={category}
            className="rounded-lg border border-neutral-600 px-2 py-1 text-neutral-300"
          >
            {category}
          </span>
        ))}
      </div>

      <div>
        <h3 className="wrap-break-word font-bebas text-3xl uppercase leading-none text-white">
          {business.name}
        </h3>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-neutral-700 pt-4 font-DMSans text-sm">
          {business.website ? (
            <>
              <span className="min-w-0 break-all text-neutral-400 transition-colors duration-300 group-hover:text-yellow">
                {displayUrl(business.website)}
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 text-yellow transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </>
          ) : (
            <span className="text-neutral-400">Website coming soon</span>
          )}
        </div>
      </div>
    </>
  );

  const className =
    "flex min-h-60 flex-col justify-between gap-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-5 sm:aspect-square sm:min-h-0";

  if (!business.website) return <div className={className}>{content}</div>;

  return (
    <a
      href={`https://${business.website}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`group ${className} ${focusRing} transition-colors duration-300 cursor-none hover:border-yellow`}
    >
      {content}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function CommunityDirectory({
  group,
}: {
  group: CommunityGroup;
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const filters = useMemo(
    () => [
      { value: null, label: "All", count: group.businesses.length },
      ...group.categories.map((category) => ({
        value: category,
        label: category,
        count: group.businesses.filter((business) =>
          categoriesOf(business).includes(category),
        ).length,
      })),
    ],
    [group],
  );

  // "All" lists every business once, under its main category. A single
  // category also includes the businesses that have it as a secondary one.
  const sections = useMemo(() => {
    const found = group.businesses.filter((business) =>
      matchesQuery(business, query.trim()),
    );

    return group.categories
      .filter((category) => !activeCategory || category === activeCategory)
      .map((category) => ({
        category,
        businesses: [
          ...found.filter((business) => business.category === category),
          ...(activeCategory
            ? found.filter((business) =>
                business.secondaryCategories?.includes(category),
              )
            : []),
        ],
      }))
      .filter((section) => section.businesses.length > 0);
  }, [group, activeCategory, query]);

  const resultCount = sections.reduce(
    (total, section) => total + section.businesses.length,
    0,
  );

  const reset = () => {
    setActiveCategory(null);
    setQuery("");
  };

  return (
    <>
      <header className="hero-reveal motion-reduce:animate-none! motion-reduce:opacity-100! px-6 pt-20 md:px-12 md:pt-32">
        <div className="flex flex-wrap items-center justify-between gap-4 font-DMSans text-sm">
          <Link
            href="/community"
            className={`${focusRing} text-neutral-400 transition-colors duration-300 cursor-none hover:text-white`}
          >
            <span aria-hidden="true">←</span> Community
          </Link>

          <nav
            aria-label="Community groups"
            className="flex rounded-xl border border-neutral-800 p-1"
          >
            {communityGroups.map((item) => (
              <Link
                key={item.slug}
                href={`/community/${item.slug}`}
                aria-current={item.slug === group.slug ? "page" : undefined}
                className={`${focusRing} rounded-lg px-4 py-1.5 transition-colors duration-300 cursor-none ${
                  item.slug === group.slug
                    ? "bg-neutral-800 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {item.shortTitle}
              </Link>
            ))}
          </nav>
        </div>

        <h1 className="mt-8 font-bebas text-5xl uppercase leading-none text-yellow md:mt-10 md:text-8xl">
          <GroupTitle title={group.title} />
        </h1>
        <p className="mt-4 max-w-xl font-DMSans text-base leading-relaxed text-neutral-400">
          {group.description}
        </p>
      </header>

      <section
        aria-label="Search and filter"
        className="hero-reveal hero-reveal-delay-1 motion-reduce:animate-none! motion-reduce:opacity-100! px-6 pt-10 md:px-12"
      >
        <div className="border-b border-neutral-800 pb-10">
          <label htmlFor="community-search" className="sr-only">
            Search by name, category or website
          </label>
          <input
            id="community-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, category or website"
            autoComplete="off"
            className="w-full max-w-xl rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 font-DMSans text-base text-white outline-none transition-colors duration-300 cursor-none placeholder:text-neutral-400 focus:border-yellow"
          />

          <div
            role="group"
            aria-label="Filter by category"
            className="mt-6 flex flex-wrap gap-3"
          >
            {filters.map(({ value, label, count }) => {
              const isActive = activeCategory === value;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(isActive ? null : value)}
                  className={`${focusRing} rounded-xl border border-yellow px-4 py-2 text-left font-DMSans text-xs uppercase tracking-widest transition-colors duration-300 cursor-none md:py-1 md:text-sm ${
                    isActive
                      ? "bg-yellow text-neutral-950"
                      : "text-yellow hover:bg-yellow/10"
                  }`}
                >
                  {label} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="hero-reveal hero-reveal-delay-2 motion-reduce:animate-none! motion-reduce:opacity-100! px-6 pb-16 pt-6 md:px-12 md:pb-24">
        <p
          aria-live="polite"
          className="font-DMSans text-sm text-neutral-400"
        >
          {resultCount} {resultCount === 1 ? "business" : "businesses"}
        </p>

        {sections.map(({ category, businesses }) => (
          <section key={category} aria-label={category} className="mt-10">
            <h2 className="mb-6 font-bebas text-3xl uppercase leading-none text-white md:text-4xl">
              {category}{" "}
              <span className="text-neutral-500">{businesses.length}</span>
            </h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-6">
              {businesses.map((business) => (
                <li key={business.slug}>
                  <BusinessCard business={business} />
                </li>
              ))}
            </ul>
          </section>
        ))}

        {resultCount === 0 && (
          <div className="py-20 text-center font-DMSans">
            <p className="text-lg text-neutral-300">
              No businesses match your search.
            </p>
            <button
              type="button"
              onClick={reset}
              className={`${focusRing} mt-5 rounded-xl border border-yellow px-5 py-2 text-sm text-yellow transition-colors duration-300 cursor-none hover:bg-yellow/10`}
            >
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
