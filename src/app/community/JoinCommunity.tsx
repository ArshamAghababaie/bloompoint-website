import Link from "next/link";

export default function JoinCommunity() {
  return (
    <section className="px-6 md:px-12 pb-16 md:pb-24">
      <Link
        href="/#bookAMeeting"
        className="group flex flex-col gap-8 rounded-2xl bg-yellow p-8 text-neutral-950 cursor-none outline-offset-4 focus-visible:outline-2 focus-visible:outline-yellow md:flex-row md:items-end md:justify-between md:p-12"
      >
        <div>
          <h2 className="font-bebas text-4xl uppercase leading-none md:text-6xl">
            Join the community
          </h2>
          <p className="mt-4 max-w-xl font-DMSans text-sm leading-relaxed md:text-base">
            Run a small business or a studio? Tell us what you do and what you
            are looking for, and we will find where you fit.
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-3 self-start rounded-xl bg-neutral-950 px-6 py-3 font-DMSans text-sm font-medium text-yellow md:self-auto">
          Book a meeting
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    </section>
  );
}
