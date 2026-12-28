import type { Metadata } from "next";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import CommunityDirectory from "../CommunityDirectory";
import JoinCommunity from "../JoinCommunity";
import { studiosGroup } from "../community-data";

export const metadata: Metadata = {
  title: "Studios | BloomPoint Community",
  description: studiosGroup.description,
};

export default function Studios() {
  return (
    <div className="overflow-hidden bg-neutral-950">
      <Navbar />
      <main>
        <CommunityDirectory group={studiosGroup} />
        <JoinCommunity />
      </main>
      <Footer />
    </div>
  );
}
