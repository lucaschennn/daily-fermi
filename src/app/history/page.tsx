import type { Metadata } from "next";
import { HistoryView } from "@/components/HistoryView";

export const metadata: Metadata = {
  title: "Your history · Daily Fermi",
  description: "Your past Daily Fermi games, scores and streaks.",
};

export default function HistoryPage() {
  return <HistoryView />;
}
