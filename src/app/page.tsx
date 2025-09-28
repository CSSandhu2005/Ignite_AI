import { HeroSection } from "@/components/custom/HeroSection";
import { ToolGrid } from "src/components/custom/ToolGrid";
import { AIFeatures } from "src/components/custom/AIFeatures";
import { RecentPosts } from "src/components/custom/RecentPosts";
import { Header } from "@/components/custom/Header";
import FooterSection from "@/components/custom/Footer";
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      <HeroSection />
      <ToolGrid />
      <AIFeatures />
      <RecentPosts />
      <FooterSection />
    </div>
  );
}
