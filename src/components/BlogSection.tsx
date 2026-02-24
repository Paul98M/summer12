"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight, Clock } from "lucide-react";

const BLOG_POSTS = [
    {
        id: 1,
        category: "Guía de Inversión",
        title: "Por qué invertir en tierra es la decisión más inteligente en 2026",
        excerpt: "Los factores macroeconómicos que están impulsando la plusvalía en mercados emergentes.",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=900&auto=format&fit=crop",
        date: "12 Oct 2026",
        readingTime: "5 min",
    },
    {
        id: 2,
        category: "Mercado Inmobiliario",
        title: "Cómo la naturaleza y el diseño elevan el valor de una propiedad",
        excerpt: "El diseño biofílico no es solo una tendencia: es un requisito para propiedades de alto valor.",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=900&auto=format&fit=crop",
        date: "24 Oct 2026",
        readingTime: "8 min",
    },
    {
        id: 3,
        category: "Patrimonio",
        title: "Terrenos en Gualaquiza: la oportunidad que pocos conocen",
        excerpt: "Una ciudad en expansión, infraestructura creciente y precios todavía accesibles.",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=900&auto=format&fit=crop",
        date: "3 Nov 2026",
        readingTime: "6 min",
    },
];

export default function BlogSection() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".blog-card",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power2.out",
                    scrollTrigger: { trigger: container.current, start: "top 75%" },
                }
            );
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="py-16 sm:py-20 lg:py-24 bg-white" id="blog">
            <div className="container mx-auto px-5 sm:px-6 md:px-12">

                {/* Header — mismo estilo que FeaturedProperties */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                    <div>
                        <span className="font-outfit text-xs font-semibold tracking-[0.25em] uppercase text-[#EB820F] mb-3 block">
                            Blog & Perspectivas
                        </span>
                        <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-bold text-[#2F4F3E] leading-tight">
                            Inteligencia{" "}
                            <span className="italic text-[#EB820F]">Inmobiliaria</span>
                        </h2>
                        <p className="font-jakarta text-[#2F4F3E]/60 mt-3 max-w-md">
                            Artículos, guías y análisis de mercado para que tomes las mejores decisiones.
                        </p>
                    </div>
                    <a
                        href="#"
                        className="group flex items-center gap-2 font-outfit font-semibold text-sm text-[#2F4F3E] hover:text-[#EB820F] transition-colors whitespace-nowrap border-b border-[#2F4F3E]/20 hover:border-[#EB820F] pb-1 self-end"
                    >
                        Ver todos los artículos
                        <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* Grid 3 columnas — igual que FeaturedProperties */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {BLOG_POSTS.map((post) => (
                        <article
                            key={post.id}
                            className="blog-card group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
                        >
                            {/* ── Imagen con texto encima (estilo referencia) ── */}
                            <a href="#" className="block">
                                <div className="relative h-[220px] overflow-hidden">
                                    {/* Foto */}
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* Overlay oscuro degradado — texto legible encima */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

                                    {/* Categoría */}
                                    <div className="absolute top-4 left-4">
                                        <span className="font-outfit text-[10px] font-bold tracking-[0.2em] uppercase text-[#EB820F]">
                                            {post.category}
                                        </span>
                                    </div>

                                    {/* Título sobre la imagen */}
                                    <div className="absolute bottom-0 left-0 right-0 p-5">
                                        <h3 className="font-cormorant text-xl font-bold text-white leading-tight line-clamp-3">
                                            {post.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* ── Contenido debajo ── */}
                                <div className="p-5">
                                    <p className="font-jakarta text-[#2F4F3E]/60 text-sm leading-relaxed mb-5 line-clamp-2">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between border-t border-[#2F4F3E]/8 pt-4">
                                        <span className="font-jakarta text-xs text-[#2F4F3E]/50">
                                            {post.date}
                                        </span>
                                        <div className="flex items-center gap-1 text-[#2F4F3E]/40">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span className="font-jakarta text-xs">{post.readingTime}</span>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}
