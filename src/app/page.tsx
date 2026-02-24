import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import FeaturedProperties from "@/components/FeaturedProperties";
import BlogSection from "@/components/BlogSection";
import SocialMedia from "@/components/SocialMedia";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <FeaturedProperties />
      <WhyUs />
      <BlogSection />
      <SocialMedia />
      <Footer />
    </main>
  );
}
