import { Hero } from "@/components/features/home/Hero";
import { Ticker } from "@/components/features/home/Ticker";
import { TrendingGrid } from "@/components/features/home/TrendingGrid";
import { EditorialFeed } from "@/components/features/home/EditorialFeed";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <TrendingGrid />
      <EditorialFeed />
    </>
  );
}
