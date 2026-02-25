import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogSection from "@/components/BlogSection";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog | Summer Inversiones",
    description: "Artículos, guías y análisis de mercado para que tomes las mejores decisiones de inversión inmobiliaria.",
};

export default function BlogListPage() {
    return (
        <main className="min-h-screen bg-white">
            <Header />

            {/* ── HERO BANNER ── */}
            <section className="pt-32 pb-16 sm:pt-36 sm:pb-20 bg-[#2F4F3E]">
                <div className="container mx-auto px-5 sm:px-6 md:px-12">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-white/50 text-sm font-jakarta mb-6">
                        <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
                        <ChevronRight className="w-3.5 h-3.5" />
                        <span className="text-[#EB820F] font-semibold">Blog</span>
                    </nav>

                    <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-3">
                        Inteligencia{" "}
                        <span className="italic text-[#EB820F]">Inmobiliaria</span>
                    </h1>
                    <p className="font-jakarta text-white/50 max-w-lg text-base">
                        Artículos, guías y análisis de mercado para que tomes las mejores decisiones de inversión.
                    </p>
                </div>
            </section>

            {/* ── REUSABLE BLOG COMPONENT ── */}
            {/* The BlogSection component already renders the grid of horizontal cards, so we can reuse it here. We'll add an overarching container if needed, but BlogSection has its own section tag. */}
            <div className="pt-8 pb-16 bg-[#FAFAF8]">
                <BlogSection />
            </div>

            <Footer />
        </main>
    );
}
