import type { Metadata } from "next";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import FundingContent from "./FundingContent";

export const metadata: Metadata = {
  title: "Funding | BloomPoint",
  description:
    "Support BloomPoint with a donation or become a shareholder, and see what you get in return.",
};

export default function Funding() {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <FundingContent />
      <Footer />
    </div>
  );
}
