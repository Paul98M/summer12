"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Heart, Maximize2 } from "lucide-react";

const CATEGORIES = ["Todos", "Casas", "Terrenos"];

const PROPERTIES = [
    {
        id: 1,
        title: "Terreno Sector Las Orquídeas",
        category: "Terrenos",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$32,000",
        area: "200 m²",
        features: "Servicios básicos • Zona residencial",
        image: "/terreno200m.png",
        badge: "Oportunidad",
    },
    {
        id: 2,
        title: "Casa Barrio Arturo Ávila",
        category: "Casas",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$47,000",
        area: "200 m²",
        features: "Documentación en regla • Lista para habitar",
        image: "/terreno1-2.jpg",
        badge: null,
    },
    {
        id: 3,
        title: "Terreno Sector Sevilla",
        category: "Terrenos",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$79,000",
        area: "2,210 m²",
        features: "Cerca del aeropuerto • Uso mixto",
        image: "/terreno21000.jpg",
        badge: "Exclusivo",
    },
    {
        id: 4,
        title: "Terreno Sector Sevilla – 849 m²",
        category: "Terrenos",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$60,000",
        area: "849 m²",
        features: "Entorno natural • Zona tranquila",
        image: "/terrenochocos.png",
        badge: null,
    },
];

export default function FeaturedProperties() {
    const container = useRef<HTMLDivElement>(null);
    const [activeCategory, setActiveCategory] = useState("Todos");
    const [liked, setLiked] = useState<number[]>([]);

    const filteredProps =
        activeCategory === "Todos"
            ? PROPERTIES
            : PROPERTIES.filter((p) => p.category === activeCategory);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".prop-card",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power2.out",
                    scrollTrigger: { trigger: container.current, start: "top 80%" },
                }
            );
        }, container);
        return () => ctx.revert();
    }, [activeCategory]);

    const toggleLike = (e: React.MouseEvent, id: number) => {
        e.preventDefault();
        setLiked((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    return (
        <section ref={container} className="py-16 sm:py-20 lg:py-24 bg-[#FAFAF8]" id="proyectos">
            <div className="container mx-auto px-5 sm:px-6 md:px-12">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                    <div>
                        <span className="font-outfit text-xs font-semibold tracking-[0.25em] uppercase text-[#EB820F] mb-3 block">
                            Portafolio
                        </span>
                        <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight">
                            Propiedades{" "}
                            <span className="italic text-[#EB820F]">Destacadas</span>
                        </h2>
                        <p className="font-jakarta text-[#1A1A1A]/60 mt-3 max-w-md">
                            Selección curada de terrenos y casas con plusvalía garantizada en Gualaquiza.
                        </p>
                    </div>

                    {/* Filter pills */}
                    <div className="flex gap-2 flex-wrap">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 rounded-full font-jakarta text-sm font-medium transition-all duration-300 border ${activeCategory === cat
                                    ? "bg-[#2F4F3E] text-white border-[#2F4F3E] shadow-lg shadow-[#2F4F3E]/20"
                                    : "bg-white text-[#1A1A1A]/70 border-[#2F4F3E]/15 hover:border-[#2F4F3E]/40"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid — 3 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {filteredProps.map((prop) => (
                        <a
                            key={prop.id}
                            href="#"
                            className="prop-card group block bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
                        >
                            {/* ── Imagen ────────────────────────────── */}
                            <div className="relative h-[240px] overflow-hidden bg-gray-100">
                                <img
                                    src={prop.image}
                                    alt={prop.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                                {/* Badges top-left */}
                                <div className="absolute top-4 left-4 flex gap-2">
                                    <span className="bg-[#EB820F] text-white text-xs font-outfit font-semibold px-3 py-1 rounded-full shadow">
                                        {prop.type}
                                    </span>
                                    <span className="bg-white/90 backdrop-blur-sm text-[#1A1A1A] text-xs font-outfit font-semibold px-3 py-1 rounded-full shadow">
                                        {prop.category}
                                    </span>
                                </div>

                                {/* Exclusive badge */}
                                {prop.badge && (
                                    <div className="absolute top-4 right-14 flex">
                                        <span className="bg-[#2F4F3E] text-white text-xs font-outfit font-bold px-3 py-1 rounded-full shadow">
                                            {prop.badge}
                                        </span>
                                    </div>
                                )}

                                {/* Heart button */}
                                <button
                                    onClick={(e) => toggleLike(e, prop.id)}
                                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow hover:scale-110 transition-transform duration-200"
                                >
                                    <Heart
                                        className={`w-4 h-4 transition-colors duration-200 ${liked.includes(prop.id)
                                            ? "fill-[#EB820F] text-[#EB820F]"
                                            : "text-[#1A1A1A]/60"
                                            }`}
                                    />
                                </button>

                                {/* Area chip bottom */}
                                <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow">
                                    <Maximize2 className="w-3.5 h-3.5 text-[#1A1A1A]" />
                                    <span className="text-xs font-jakarta font-semibold text-[#1A1A1A]">
                                        {prop.area}
                                    </span>
                                </div>
                            </div>

                            {/* ── Contenido ─────────────────────────── */}
                            <div className="p-6">
                                {/* Precio */}
                                <p className="font-outfit text-2xl font-bold text-[#EB820F] mb-1">
                                    {prop.price}
                                </p>

                                {/* Título */}
                                <h3 className="font-cormorant text-xl font-bold text-[#1A1A1A] mb-2 group-hover:text-[#EB820F] transition-colors leading-tight">
                                    {prop.title}
                                </h3>

                                {/* Ubicación */}
                                <div className="flex items-center gap-1.5 text-[#1A1A1A]/50 text-sm font-jakarta mb-4">
                                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                                    <span>{prop.location}</span>
                                </div>

                                {/* Divider */}
                                <div className="border-t border-[#2F4F3E]/8 pt-4">
                                    <p className="font-jakarta text-[#1A1A1A]/55 text-sm leading-relaxed">
                                        {prop.features}
                                    </p>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Ver todas */}
                <div className="mt-14 flex justify-center">
                    <button className="flex items-center gap-3 px-8 py-3.5 rounded-full border-2 border-[#2F4F3E]/20 text-[#1A1A1A] font-outfit font-semibold text-sm hover:bg-[#2F4F3E] hover:text-white hover:border-[#2F4F3E] transition-all duration-300">
                        Ver todas las propiedades
                        <span className="w-6 h-6 rounded-full bg-[#EB820F]/15 flex items-center justify-center">
                            <svg className="w-3 h-3 text-[#EB820F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </span>
                    </button>
                </div>

            </div>
        </section>
    );
}
