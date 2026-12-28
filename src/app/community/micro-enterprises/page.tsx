import type { Metadata } from "next";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import CommunityDirectory from "../CommunityDirectory";
import JoinCommunity from "../JoinCommunity";
import { microEnterprisesGroup } from "../community-data";

export const metadata: Metadata = {
  title: "Micro Enterprises | BloomPoint Community",
  description: microEnterprisesGroup.description,
};

export default function MicroEnterprises() {
  return (
    <div className="overflow-hidden bg-neutral-950">
      <Navbar />
      <main>
        <CommunityDirectory group={microEnterprisesGroup} />
        <JoinCommunity />
      </main>
      <Footer />
    </div>
  );
}
