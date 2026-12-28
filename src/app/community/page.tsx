import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import GroupTitle from "./GroupTitle";
import JoinCommunity from "./JoinCommunity";
import { communityGroups } from "./community-data";

export const metadata: Metadata = {
  title: "Community | BloomPoint",
  description:
    "Explore the micro enterprises and studios in and around the BloomPoint network.",
};

export default function Community() {
  return (
    <div className="overflow-hidden bg-neutral-950">
      <Navbar />

      <main>
        <header className="hero-reveal motion-reduce:animate-none! motion-reduce:opacity-100! px-6 pt-24 md:px-12 md:pt-36">
          <h1 className="font-bebas text-6xl uppercase leading-none text-yellow md:text-8xl">
            Community
          </h1>
          <p className="mt-4 max-w-xl font-DMSans text-base leading-relaxed text-neutral-400 md:text-lg">
            Explore the businesses in and around our network. Choose a group to
            start.
          </p>
        </header>

        <div className="hero-reveal hero-reveal-delay-1 motion-reduce:animate-none! motion-reduce:opacity-100! grid gap-6 px-6 py-10 md:grid-cols-2 md:gap-8 md:px-12 md:py-14">
          {communityGroups.map((group) => (
            <Link
              key={group.slug}
              href={`/community/${group.slug}`}
              className="group flex min-h-96 flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-8 transition-colors duration-500 cursor-none outline-offset-4 hover:border-yellow hover:bg-yellow focus-visible:outline-2 focus-visible:outline-yellow md:min-h-125 md:p-10"
            >
              <p className="font-DMSans text-sm text-neutral-400 transition-colors duration-500 group-hover:text-neutral-800">
                {group.businesses.length} businesses
                <br />
                {group.categories.length} categories
              </p>

              <div>
                <h2 className="font-bebas text-5xl uppercase leading-none text-white transition-colors duration-500 group-hover:text-neutral-950 lg:text-7xl">
                  <GroupTitle title={group.title} />
                </h2>
                <div className="mt-5 flex items-end justify-between gap-6">
                  <p className="max-w-md font-DMSans text-sm leading-relaxed text-neutral-400 transition-colors duration-500 group-hover:text-neutral-800 md:text-base">
                    {group.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-3xl leading-none text-yellow transition duration-500 group-hover:translate-x-1 group-hover:text-neutral-950"
                  >
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <JoinCommunity />
      </main>

      <Footer />
    </div>
  );
}
