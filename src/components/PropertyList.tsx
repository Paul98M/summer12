"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Heart, Maximize2, Search, ChevronRight, LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";

/* ── Data ───────────────────────────────────────────────── */
const CATEGORIES = ["Todos", "Casas", "Terrenos"];

import { ALL_PROPERTIES } from "@/data/properties";

/* ── Component ──────────────────────────────────────────── */
export default function PropertyList() {
    const gridRef = useRef<HTMLDivElement>(null);
    const [activeCategory, setActiveCategory] = useState("Todos");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState<"none" | "asc" | "desc">("none");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [liked, setLiked] = useState<string[]>([]);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    /* ── Filtering & sorting ── */
    const filtered = ALL_PROPERTIES.filter((p) => {
        const matchCategory = activeCategory === "Todos" || p.category === activeCategory;
        const matchSearch =
            searchQuery === "" ||
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    const sorted = [...filtered].sort((a, b) => {
        if (sortOrder === "asc") return a.title.localeCompare(b.title);
        if (sortOrder === "desc") return b.title.localeCompare(a.title);
        return 0;
    });

    /* ── GSAP ── */
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        if (!gridRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".pl-card",
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
                }
            );
        }, gridRef);
        return () => ctx.revert();
    }, [activeCategory, searchQuery, sortOrder]);

    const toggleLike = (e: React.MouseEvent, id: string) => {
        e.preventDefault();
        setLiked((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    return (
        <>
            {/* ═══════════════ HERO BANNER ═══════════════ */}
            <section className="pt-32 pb-16 sm:pt-36 sm:pb-20 bg-[#2F4F3E]">
                <div className="container mx-auto px-5 sm:px-6 md:px-12">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-white/50 text-sm font-jakarta mb-6">
                        <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
                        <ChevronRight className="w-3.5 h-3.5" />
                        <span className="text-[#EB820F] font-semibold">Propiedades</span>
                    </nav>

                    <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-3">
                        Nuestras{" "}
                        <span className="italic text-[#EB820F]">Propiedades</span>
                    </h1>
                    <p className="font-jakarta text-white/50 max-w-lg text-base">
                        Explora nuestra selección curada de terrenos y casas con plusvalía garantizada en Gualaquiza.
                    </p>
                </div>
            </section>

            {/* ═══════════════ MAIN CONTENT ═══════════════ */}
            <section className="bg-[#FAFAF8] py-12 sm:py-16 lg:py-20">
                <div className="container mx-auto px-5 sm:px-6 md:px-12">
                    <div className="lg:grid lg:grid-cols-12 gap-8">

                        {/* ── SIDEBAR (desktop) ── */}
                        <aside className="hidden lg:block lg:col-span-3">
                            <div className="sticky top-28 bg-white rounded-3xl p-8 shadow-sm border border-[#2F4F3E]/8">
                                <h3 className="font-outfit text-lg font-bold text-[#1A1A1A] mb-6">Búsqueda Avanzada</h3>

                                {/* Search input */}
                                <div className="relative mb-5">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/30" />
                                    <input
                                        type="text"
                                        placeholder="Buscar propiedad..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-[#FAFAF8] border border-[#2F4F3E]/10 rounded-xl font-jakarta text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/35 focus:outline-none focus:border-[#2F4F3E]/30 focus:ring-2 focus:ring-[#2F4F3E]/10 transition-all"
                                    />
                                </div>

                                {/* Category select */}
                                <div className="mb-5">
                                    <label className="font-jakarta text-xs font-semibold text-[#1A1A1A]/50 uppercase tracking-wider mb-2 block">
                                        Categoría
                                    </label>
                                    <select
                                        value={activeCategory}
                                        onChange={(e) => setActiveCategory(e.target.value)}
                                        className="w-full py-3 px-4 bg-[#FAFAF8] border border-[#2F4F3E]/10 rounded-xl font-jakarta text-sm text-[#1A1A1A] focus:outline-none focus:border-[#2F4F3E]/30 transition-all appearance-none cursor-pointer"
                                    >
                                        {CATEGORIES.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Sort select */}
                                <div className="mb-6">
                                    <label className="font-jakarta text-xs font-semibold text-[#1A1A1A]/50 uppercase tracking-wider mb-2 block">
                                        Ordenar por
                                    </label>
                                    <select
                                        value={sortOrder}
                                        onChange={(e) => setSortOrder(e.target.value as "none" | "asc" | "desc")}
                                        className="w-full py-3 px-4 bg-[#FAFAF8] border border-[#2F4F3E]/10 rounded-xl font-jakarta text-sm text-[#1A1A1A] focus:outline-none focus:border-[#2F4F3E]/30 transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="none">Sin orden</option>
                                        <option value="asc">Título (A–Z)</option>
                                        <option value="desc">Título (Z–A)</option>
                                    </select>
                                </div>

                                {/* Action button */}
                                <button
                                    onClick={() => { setActiveCategory("Todos"); setSearchQuery(""); setSortOrder("none"); }}
                                    className="w-full py-3 rounded-full bg-[#2F4F3E] text-white font-jakarta font-bold text-sm hover:bg-[#243d30] transition-colors duration-300"
                                >
                                    Limpiar filtros
                                </button>
                            </div>
                        </aside>

                        {/* ── MOBILE FILTERS TRIGGER ── */}
                        <div className="lg:hidden flex items-center justify-between mb-6">
                            <p className="font-outfit text-sm font-semibold text-[#1A1A1A]">
                                {sorted.length} propiedades encontradas
                            </p>
                            <button
                                onClick={() => setMobileFiltersOpen(true)}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#2F4F3E]/15 font-jakarta text-sm font-medium text-[#1A1A1A] hover:border-[#2F4F3E]/40 transition-colors"
                            >
                                <SlidersHorizontal className="w-4 h-4" />
                                Filtros
                            </button>
                        </div>

                        {/* ── MOBILE FILTERS DRAWER ── */}
                        {mobileFiltersOpen && (
                            <div className="fixed inset-0 z-50 lg:hidden">
                                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
                                <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl p-8 overflow-y-auto">
                                    <button onClick={() => setMobileFiltersOpen(false)} className="absolute top-5 right-5 text-[#1A1A1A]/50 hover:text-[#1A1A1A]">
                                        <X className="w-5 h-5" />
                                    </button>
                                    <h3 className="font-outfit text-xl font-bold text-[#1A1A1A] mb-8">Filtros</h3>

                                    <div className="relative mb-5">
                                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/30" />
                                        <input
                                            type="text"
                                            placeholder="Buscar propiedad..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full pl-10 pr-4 py-3 bg-[#FAFAF8] border border-[#2F4F3E]/10 rounded-xl font-jakarta text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/35 focus:outline-none focus:border-[#2F4F3E]/30 transition-all"
                                        />
                                    </div>

                                    <label className="font-jakarta text-xs font-semibold text-[#1A1A1A]/50 uppercase tracking-wider mb-2 block">Categoría</label>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {CATEGORIES.map((cat) => (
                                            <button
                                                key={cat}
                                                onClick={() => setActiveCategory(cat)}
                                                className={`px-4 py-2 rounded-full font-jakarta text-sm font-medium transition-all border ${activeCategory === cat
                                                    ? "bg-[#2F4F3E] text-white border-[#2F4F3E]"
                                                    : "bg-white text-[#1A1A1A]/70 border-[#2F4F3E]/15 hover:border-[#2F4F3E]/40"
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>

                                    <label className="font-jakarta text-xs font-semibold text-[#1A1A1A]/50 uppercase tracking-wider mb-2 block">Ordenar</label>
                                    <select
                                        value={sortOrder}
                                        onChange={(e) => setSortOrder(e.target.value as "none" | "asc" | "desc")}
                                        className="w-full py-3 px-4 bg-[#FAFAF8] border border-[#2F4F3E]/10 rounded-xl font-jakarta text-sm text-[#1A1A1A] mb-8 focus:outline-none"
                                    >
                                        <option value="none">Sin orden</option>
                                        <option value="asc">Título (A–Z)</option>
                                        <option value="desc">Título (Z–A)</option>
                                    </select>

                                    <button
                                        onClick={() => { setMobileFiltersOpen(false); }}
                                        className="w-full py-3.5 rounded-full bg-[#EB820F] text-white font-jakarta font-bold text-sm hover:bg-[#c96c0b] transition-colors"
                                    >
                                        Aplicar filtros
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ── PROPERTY GRID ── */}
                        <div className="lg:col-span-9">
                            {/* Toolbar */}
                            <div className="hidden lg:flex items-center justify-between mb-8">
                                <p className="font-outfit text-sm font-semibold text-[#1A1A1A]">
                                    <span className="text-[#EB820F] font-bold text-lg">{sorted.length}</span>{" "}
                                    propiedades encontradas
                                </p>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setViewMode("grid")}
                                        className={`p-2.5 rounded-xl border transition-all duration-200 ${viewMode === "grid"
                                            ? "bg-[#2F4F3E] text-white border-[#2F4F3E] shadow-md"
                                            : "bg-white text-[#1A1A1A]/50 border-[#2F4F3E]/10 hover:border-[#2F4F3E]/30"
                                            }`}
                                    >
                                        <LayoutGrid className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode("list")}
                                        className={`p-2.5 rounded-xl border transition-all duration-200 ${viewMode === "list"
                                            ? "bg-[#2F4F3E] text-white border-[#2F4F3E] shadow-md"
                                            : "bg-white text-[#1A1A1A]/50 border-[#2F4F3E]/10 hover:border-[#2F4F3E]/30"
                                            }`}
                                    >
                                        <List className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Cards */}
                            <div
                                ref={gridRef}
                                className={
                                    viewMode === "grid"
                                        ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7"
                                        : "flex flex-col gap-6"
                                }
                            >
                                {sorted.length > 0 ? (
                                    sorted.map((prop) => (
                                        <Link
                                            key={prop.id}
                                            href={`/propiedades/${prop.id}`}
                                            className={`pl-card group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 ${viewMode === "list" ? "flex flex-row" : "block"
                                                }`}
                                        >
                                            {/* ── Image ── */}
                                            <div className={`relative overflow-hidden bg-gray-100 ${viewMode === "list" ? "w-[35%] min-h-[200px]" : "h-[240px]"}`}>
                                                <img
                                                    src={prop.image}
                                                    alt={prop.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                                                {/* Badges */}
                                                <div className="absolute top-4 left-4 flex gap-2">
                                                    <span className="bg-[#EB820F] text-white text-xs font-outfit font-semibold px-3 py-1 rounded-full shadow">
                                                        {prop.type}
                                                    </span>
                                                    <span className="bg-white/90 backdrop-blur-sm text-[#1A1A1A] text-xs font-outfit font-semibold px-3 py-1 rounded-full shadow">
                                                        {prop.category}
                                                    </span>
                                                </div>

                                                {prop.badge && (
                                                    <div className="absolute top-4 right-14">
                                                        <span className="bg-[#2F4F3E] text-white text-xs font-outfit font-bold px-3 py-1 rounded-full shadow">
                                                            {prop.badge}
                                                        </span>
                                                    </div>
                                                )}

                                                {/* Heart */}
                                                <button
                                                    onClick={(e) => toggleLike(e, prop.id)}
                                                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow hover:scale-110 transition-transform duration-200"
                                                >
                                                    <Heart className={`w-4 h-4 transition-colors duration-200 ${liked.includes(prop.id) ? "fill-[#EB820F] text-[#EB820F]" : "text-[#1A1A1A]/60"}`} />
                                                </button>

                                                {/* Area chip */}
                                                <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow">
                                                    <Maximize2 className="w-3.5 h-3.5 text-[#1A1A1A]" />
                                                    <span className="text-xs font-jakarta font-semibold text-[#1A1A1A]">{prop.area}</span>
                                                </div>
                                            </div>

                                            {/* ── Content ── */}
                                            <div className={`p-6 ${viewMode === "list" ? "w-[65%] flex flex-col justify-center" : ""}`}>
                                                <p className="font-outfit text-2xl font-bold text-[#EB820F] mb-1">{prop.price}</p>
                                                <h3 className="font-cormorant text-xl font-bold text-[#1A1A1A] mb-2 group-hover:text-[#EB820F] transition-colors leading-tight">
                                                    {prop.title}
                                                </h3>
                                                <div className="flex items-center gap-1.5 text-[#1A1A1A]/50 text-sm font-jakarta mb-4">
                                                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                                                    <span>{prop.location}</span>
                                                </div>
                                                <div className="border-t border-[#2F4F3E]/8 pt-4">
                                                    <p className="font-jakarta text-[#1A1A1A]/55 text-sm leading-relaxed">{prop.features}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="col-span-full flex flex-col items-center justify-center py-20">
                                        <Search className="w-12 h-12 text-[#2F4F3E]/20 mb-4" />
                                        <p className="font-outfit text-lg font-semibold text-[#1A1A1A]/40">No se encontraron propiedades</p>
                                        <p className="font-jakarta text-sm text-[#1A1A1A]/30 mt-1">Intenta con otros filtros</p>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
