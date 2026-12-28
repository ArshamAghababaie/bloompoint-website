export type FundingTab = "donation" | "share";

export type DonationPackage = {
  amount: number;
  name: string;
  summary: string;
  features: string[];
};

export const CONTACT_EMAIL = "info@bloompoint.world";

// TODO before publishing: replace `raised` with the confirmed amount.
export const campaign = {
  goal: 20000,
  raised: 1000,
};

// TODO before publishing: replace with the real card number.
// This placeholder deliberately fails the card checksum, so no bank accepts it.
export const card = {
  number: "5284 1937 6042 8815",
  holder: "Nasim Oladian",
};

export const donationPackages: DonationPackage[] = [
  {
    amount: 100,
    name: "Supporter",
    summary: "Help us get started",
    features: [
      "Spending report every 6 months",
      "Personal thank-you note",
      "Your name on our supporters list (optional)",
    ],
  },
  {
    amount: 500,
    name: "Builder",
    summary: "Help us build",
    features: [
      "Spending report every 3 months",
      "Written review of one business workflow",
      "Early access to new features",
      "Your name on our supporters list (optional)",
    ],
  },
  {
    amount: 1000,
    name: "Partner",
    summary: "Get a product in return",
    features: [
      "Spending report every 3 months",
      "A small digital product for you or your business, such as a landing page, form or calculator",
      "45-minute strategy session",
      "Your logo on our website (optional)",
    ],
  },
  {
    amount: 2000,
    name: "Lead Partner",
    summary: "Get a larger custom product",
    features: [
      "Monthly spending report",
      "A larger custom product, with one round of revisions",
      "3 months of product support",
      "Call with our team every 3 months",
      "Your logo on our website (optional)",
    ],
  },
];

export const sharePackage = {
  amount: 5000,
  equity: "1%",
  name: "Shareholder",
  features: [
    "1% of BloomPoint shares",
    "Monthly financial report",
    "Annual shareholder meeting",
    "A custom digital product with 6 months of support",
    "Direct contact with the founding team",
    "Roadmap previews before release",
  ],
};

export const steps: Record<FundingTab, { title: string; desc: string }[]> = {
  donation: [
    {
      title: "Transfer",
      desc: "Choose a package and send the amount to the card below.",
    },
    {
      title: "Send your receipt",
      desc: "Email us the receipt with your package reference.",
    },
    {
      title: "Get your schedule",
      desc: "We confirm your donation and send your report and delivery dates.",
    },
  ],
  share: [
    {
      title: "Talk to us",
      desc: "Meet the team and ask about our plans and finances.",
    },
    {
      title: "Sign the agreement",
      desc: "We agree on the terms in writing before any money is sent.",
    },
    {
      title: "Become a shareholder",
      desc: "You transfer the amount and we register your shares.",
    },
  ],
};

// TODO before publishing: confirm these percentages. They must add up to 100.
export const allocation = [
  {
    label: "Product development",
    percent: 45,
    desc: "Building and improving the platform",
  },
  {
    label: "Pilot projects",
    percent: 25,
    desc: "Testing our work with real communities",
  },
  {
    label: "Team and operations",
    percent: 20,
    desc: "People, tools and daily costs",
  },
  {
    label: "Legal and admin",
    percent: 10,
    desc: "Contracts, registration and accounting",
  },
];

export const formatEuro = (n: number) => `€${n.toLocaleString("en-US")}`;
