import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import FeaturedProperties from "@/components/FeaturedProperties";
import InvestmentDashboard from "@/components/InvestmentDashboard";
import BlogSection from "@/components/BlogSection";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <WhyUs />
      <FeaturedProperties />
      <InvestmentDashboard />
      <BlogSection />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
