"use client";

import { useRef, useState } from "react";
import BankCard from "./BankCard";
import {
  CONTACT_EMAIL,
  allocation,
  campaign,
  card,
  donationPackages,
  formatEuro,
  sharePackage,
  steps,
  type FundingTab,
} from "./funding-data";

const tabs: { id: FundingTab; label: string }[] = [
  { id: "donation", label: "Donation" },
  { id: "share", label: "Share" },
];

const mailto = (subject: string, body: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const shareMailto = mailto(
  "Becoming a BloomPoint shareholder",
  `Hello,\n\nI would like to talk about the ${formatEuro(sharePackage.amount)} shareholder package.\n\nName:\nCompany:\nPhone:`,
);

function Feature({ children }: { children: string }) {
  return (
    <li className="flex border-b border-neutral-300 group-hover:border-neutral-600 py-2">
      <span
        aria-hidden="true"
        className="-mt-1 pr-2 text-yellow group-hover:text-neutral-800 transition duration-200"
      >
        →
      </span>
      <span className="text-sm text-neutral-500 font-medium group-hover:text-neutral-800 transition duration-200">
        {children}
      </span>
    </li>
  );
}

// `.reveal` elements get their `visible` class from RevealObserver, outside
// React. Keep their className static, or a re-render will hide them again.
export default function FundingContent() {
  const [activeTab, setActiveTab] = useState<FundingTab>("donation");
  const [displayedTab, setDisplayedTab] = useState<FundingTab>("donation");
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const transferRef = useRef<HTMLElement>(null);

  const progress = Math.min(
    100,
    Math.round((campaign.raised / campaign.goal) * 100),
  );
  const reference = `BP-${selectedAmount}`;
  const receiptMailto = mailto(
    `Donation receipt ${reference}`,
    `Hello,\n\nI have transferred ${formatEuro(selectedAmount)} (reference ${reference}). My receipt is attached.\n\nName:\nCompany:`,
  );

  const switchTab = (tab: FundingTab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    setTimeout(() => setDisplayedTab(tab), 200);
  };

  const selectPackage = (amount: number) => {
    setSelectedAmount(amount);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    transferRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(card.number.replace(/\s/g, ""));
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 2000);
  };

  return (
    <main>
      <div className="pt-20 px-4 sm:px-6 md:px-10 lg:px-12 bg-light-gray text-yellow max-[767px]:pt-16 max-[767px]:px-6">
        <h1 className="reveal reveal-delay-1 pt-20 font-bebas text-6xl xl:text-7xl uppercase max-[767px]:pt-12">
          <span className="block text-neutral-950">Fund</span>
          <span className="block">BloomPoint</span>
        </h1>

        <p className="reveal reveal-delay-2 mt-4 mb-9.5 max-w-115 font-DMSans text-[0.95rem] font-light leading-[1.8] text-neutral-500 max-[767px]:max-w-full">
          Help us build a platform for community-led growth. Make a donation or
          become a shareholder. Every package includes regular reports on how
          the money is spent.
        </p>

        {/* Progress */}
        <div className="reveal reveal-delay-2 mb-10 max-w-160 font-DMSans">
          <div className="flex items-end justify-between gap-4">
            <p className="text-sm text-neutral-500">
              <span className="font-bebas text-4xl text-neutral-950">
                {formatEuro(campaign.raised)}
              </span>{" "}
              raised of {formatEuro(campaign.goal)}
            </p>
            <p className="font-bebas text-2xl text-neutral-950">{progress}%</p>
          </div>
          <div
            role="progressbar"
            aria-label="Funding progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="mt-2 h-3 overflow-hidden rounded-full bg-neutral-300"
          >
            <div
              style={{ width: `${progress}%` }}
              className="h-full origin-left scale-x-0 rounded-full bg-yellow transition-transform delay-500 duration-1000 ease-out in-[.visible]:scale-x-100 motion-reduce:transition-none"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="reveal reveal-delay-2 flex justify-start">
          <div className="inline-flex items-center border border-neutral-600 rounded-2xl p-1 font-DMSans">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeTab === tab.id}
                onClick={() => switchTab(tab.id)}
                className={`px-6 py-2 rounded-xl text-sm font-medium transition-colors duration-200 cursor-none ${
                  activeTab === tab.id
                    ? "bg-yellow text-neutral-950"
                    : "text-neutral-500 hover:text-neutral-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={displayedTab}
          className={`pb-24 transition-opacity duration-200 max-[767px]:pb-16 ${
            activeTab === displayedTab ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Packages */}
          {displayedTab === "donation" ? (
            <div className="grid grid-cols-4 gap-2 mt-8 max-[1023px]:grid-cols-2 max-[1023px]:gap-4 max-[767px]:grid-cols-1 max-[767px]:gap-6 max-[767px]:mt-10">
              {donationPackages.map((p, i) => {
                const selected = p.amount === selectedAmount;
                return (
                  <div key={p.amount} className={`reveal reveal-delay-${i + 1}`}>
                    <div
                      className={`group flex h-full flex-col p-8 border shadow-2xl shadow-neutral-200 rounded-3xl hover:bg-yellow transition-colors duration-200 max-[767px]:p-7 ${
                        selected
                          ? "border-yellow ring-2 ring-yellow"
                          : "border-neutral-600"
                      }`}
                    >
                      <div className="border-b border-neutral-500 pb-4">
                        <h2 className="text-4xl font-bebas text-neutral-950">
                          {p.name}
                        </h2>
                        <p className="text-xs font-medium font-DMSans text-neutral-500 group-hover:text-neutral-700 transition duration-200">
                          {p.summary}
                        </p>
                      </div>
                      <p className="mt-6 text-neutral-500 font-DMSans group-hover:text-neutral-700 transition duration-200">
                        <span className="text-[32px] text-neutral-950 font-bebas">
                          {formatEuro(p.amount)}
                        </span>{" "}
                        / Donation
                      </p>
                      <ul className="mt-8 mb-10 font-DMSans">
                        {p.features.map((f) => (
                          <Feature key={f}>{f}</Feature>
                        ))}
                      </ul>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectPackage(p.amount)}
                        className={`mt-auto w-full rounded-xl border border-neutral-950 px-4 py-3 font-DMSans text-sm font-medium transition-colors duration-200 cursor-none hover:bg-neutral-950 hover:text-light-gray ${
                          selected
                            ? "bg-neutral-950 text-light-gray"
                            : "text-neutral-950"
                        }`}
                      >
                        Donate {formatEuro(p.amount)}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="reveal reveal-delay-1 mt-8 max-w-5xl max-[767px]:mt-10">
              <div className="group grid grid-cols-2 gap-12 p-10 border border-neutral-600 shadow-2xl shadow-neutral-200 rounded-3xl hover:bg-yellow transition-colors duration-200 max-[767px]:grid-cols-1 max-[767px]:gap-8 max-[767px]:p-7">
                <div className="flex flex-col">
                  <h2 className="border-b border-neutral-500 pb-4 text-4xl font-bebas text-neutral-950">
                    {sharePackage.name}
                  </h2>
                  <p className="mt-6 font-bebas text-8xl leading-none text-neutral-950">
                    {sharePackage.equity}
                  </p>
                  <p className="font-DMSans text-neutral-500 group-hover:text-neutral-700 transition duration-200">
                    of BloomPoint shares for{" "}
                    <span className="font-bebas text-[32px] text-neutral-950">
                      {formatEuro(sharePackage.amount)}
                    </span>
                  </p>
                  <a
                    href={shareMailto}
                    className="mt-8 w-full rounded-xl bg-neutral-950 px-4 py-3 text-center font-DMSans text-sm font-medium text-light-gray transition-colors duration-200 cursor-none hover:bg-neutral-800"
                  >
                    Start a conversation
                  </a>
                  <p className="mt-3 font-DMSans text-xs leading-5 text-neutral-500 group-hover:text-neutral-700 transition duration-200">
                    Shares are transferred only after both sides sign a written
                    agreement. Please do not send money before then.
                  </p>
                </div>
                <ul className="font-DMSans">
                  {sharePackage.features.map((f) => (
                    <Feature key={f}>{f}</Feature>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Steps */}
          <section className="mt-24 max-[767px]:mt-16">
            <h2 className="reveal font-bebas text-5xl uppercase text-neutral-950">
              How it <span className="text-yellow">works</span>
            </h2>
            <ol className="mt-6 grid grid-cols-3 gap-10 font-DMSans max-[767px]:grid-cols-1 max-[767px]:gap-6">
              {steps[displayedTab].map((s, i) => (
                <li
                  key={s.title}
                  className={`reveal reveal-delay-${i + 1} border-t border-neutral-400 pt-4`}
                >
                  <h3 className="font-bebas text-2xl text-neutral-950">
                    <span className="mr-2 text-yellow">{i + 1}</span>
                    {s.title}
                  </h3>
                  <p className="mt-1 max-w-80 text-sm leading-6 text-neutral-500">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Transfer */}
          {displayedTab === "donation" && (
            <section
              ref={transferRef}
              className="mt-24 scroll-mt-28 max-[767px]:mt-16 max-[767px]:scroll-mt-20"
            >
              <h2 className="reveal font-bebas text-5xl uppercase text-neutral-950">
                Make your <span className="text-yellow">transfer</span>
              </h2>
              <div className="mt-8 grid grid-cols-2 items-center gap-16 max-[1023px]:gap-10 max-[767px]:grid-cols-1">
                <div className="reveal reveal-delay-1">
                  <BankCard number={card.number} holder={card.holder} />
                </div>

                <div className="reveal reveal-delay-2 max-w-110 font-DMSans">
                  <dl aria-live="polite">
                    <div className="flex items-baseline justify-between border-b border-neutral-300 py-3">
                      <dt className="text-sm text-neutral-500">Amount</dt>
                      <dd className="font-bebas text-4xl text-neutral-950">
                        {formatEuro(selectedAmount)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between border-b border-neutral-300 py-3">
                      <dt className="text-sm text-neutral-500">Reference</dt>
                      <dd className="font-mono text-neutral-950">
                        {reference}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-6 flex gap-3 max-[1023px]:flex-col">
                    <button
                      type="button"
                      onClick={copyNumber}
                      className="flex-1 rounded-xl bg-yellow px-4 py-3 text-sm font-medium text-neutral-950 transition-colors duration-200 cursor-none hover:bg-neutral-950 hover:text-light-gray"
                    >
                      <span aria-live="polite">
                        {copyState === "copied"
                          ? "Copied"
                          : copyState === "failed"
                            ? "Could not copy"
                            : "Copy number"}
                      </span>
                    </button>
                    <a
                      href={receiptMailto}
                      className="flex-1 rounded-xl border border-neutral-950 px-4 py-3 text-center text-sm font-medium text-neutral-950 transition-colors duration-200 cursor-none hover:bg-neutral-950 hover:text-light-gray"
                    >
                      Email your receipt
                    </a>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Allocation */}
      <section className="bg-neutral-950 px-4 sm:px-6 md:px-10 lg:px-12 py-24 max-[767px]:px-6 max-[767px]:py-16">
        <h2 className="reveal font-bebas text-5xl uppercase text-light-gray">
          Where the <span className="text-yellow">money goes</span>
        </h2>
        <p className="reveal mt-2 font-DMSans text-[0.95rem] font-light text-neutral-400">
          How we plan to spend the {formatEuro(campaign.goal)} goal.
        </p>
        <ul className="mt-10 font-DMSans">
          {allocation.map((a) => (
            <li
              key={a.label}
              className="reveal grid grid-cols-[1fr_1fr_auto] items-center gap-x-10 gap-y-3 border-t border-neutral-800 py-5 max-[767px]:grid-cols-[1fr_auto]"
            >
              <div>
                <h3 className="font-bebas text-2xl text-light-gray">
                  {a.label}
                </h3>
                <p className="text-sm text-neutral-400">{a.desc}</p>
              </div>
              <div
                aria-hidden="true"
                className="h-2 overflow-hidden rounded-full bg-neutral-800 max-[767px]:order-last max-[767px]:col-span-2"
              >
                <div
                  style={{ width: `${a.percent}%` }}
                  className="h-full origin-left scale-x-0 rounded-full bg-yellow transition-transform delay-300 duration-1000 ease-out in-[.visible]:scale-x-100 motion-reduce:transition-none"
                />
              </div>
              <p className="w-24 text-right">
                <span className="block font-bebas text-2xl text-yellow">
                  {a.percent}%
                </span>
                <span className="text-sm text-neutral-400">
                  {formatEuro((campaign.goal * a.percent) / 100)}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
