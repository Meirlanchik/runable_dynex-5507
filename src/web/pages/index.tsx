import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import CountdownTimer from "../components/CountdownTimer";
import FeaturedProducts from "../components/FeaturedProducts";
import BenefitsSection from "../components/BenefitsSection";
import ReviewsSection from "../components/ReviewsSection";
import Footer from "../components/Footer";
import { useTheme } from "../components/theme-provider";

function SectionDivider() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div
      style={{
        height: "1px",
        background: isDark
          ? "linear-gradient(to right, transparent, rgba(74,158,255,0.2), transparent)"
          : "linear-gradient(to right, transparent, rgba(26,79,216,0.15), transparent)",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    />
  );
}

export default function Index() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="relative min-h-screen" style={{ background: isDark ? "#0a0e1a" : "#f4f6fb" }}>
      <Header />
      <HeroSection />
      <CountdownTimer />
      <SectionDivider />
      <FeaturedProducts />
      <SectionDivider />
      <BenefitsSection />
      <SectionDivider />
      <ReviewsSection />
      <Footer />
    </div>
  );
}
