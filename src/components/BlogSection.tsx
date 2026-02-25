"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight } from "lucide-react";
import Link from "next/link";

/* ── Content ────────────────────────────────────────────── */
const BLOG_POSTS = [
    {
        id: 1,
        category: "Noticias del Sector",
        title: "Oportunidad Histórica en Ecuador: Tu Primera Vivienda con la Nueva Tasa del 2,99%",
        excerpt: "El sueño de tener tu casa propia en Gualaquiza nunca ha estado tan cerca. El Banco del Instituto Ecuatoriano de Seguridad Social (BIESS) ha reducido la tasa de interés del 4,99% al 2,99%.",
        image: "/credito-299.jpg", // The user will place the image in public/credito-299.jpg
        date: "27 Ene 2026",
        link: "/blog/oportunidad-historica-299"
    },
    {
        id: 2,
        category: "Guía de Inversión",
        title: "Por qué invertir en tierra es la decisión más inteligente en 2026",
        excerpt: "Los factores macroeconómicos que están impulsando la plusvalía en mercados emergentes. Una ciudad en expansión, infraestructura creciente y precios accesibles.",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=900&auto=format&fit=crop",
        date: "12 Oct 2026",
        link: "#"
    }
];

export default function BlogSection() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        if (!container.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".blog-hz-card",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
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

                {/* Header */}
                <div className="flex flex-col md:flex-row mb-12 items-center md:items-end justify-between gap-6 text-center md:text-left">
                    <div>
                        <span className="font-outfit text-xs font-semibold tracking-[0.25em] uppercase text-[#EB820F] mb-3 block">
                            Perspectivas y Noticias
                        </span>
                        <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight">
                            Nuestro <span className="italic text-[#EB820F]">Blog</span>
                        </h2>
                    </div>
                    <Link
                        href="/blog"
                        className="group flex items-center gap-2 font-outfit font-semibold text-sm text-[#1A1A1A] hover:text-[#EB820F] transition-colors whitespace-nowrap border-b border-[#2F4F3E]/20 hover:border-[#EB820F] pb-1"
                    >
                        Ver todos los artículos
                        <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Grid 2 columnas (Horizontal Cards) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {BLOG_POSTS.map((post) => (
                        <Link
                            key={post.id}
                            href={post.link}
                            className="blog-hz-card group flex flex-col sm:flex-row gap-5 sm:gap-6 bg-white rounded-3xl p-4 sm:p-5 border border-[#2F4F3E]/8 hover:border-[#2F4F3E]/20 shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                            {/* Imagen a la izquierda (en desktop) / arriba (en mobile) */}
                            <div className="relative w-full sm:w-[40%] xl:w-[35%] h-52 sm:h-full min-h-[180px] overflow-hidden rounded-2xl flex-shrink-0">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                            </div>

                            {/* Contenido a la derecha */}
                            <div className="flex-1 flex flex-col justify-center py-2 sm:py-4 sm:pr-4">
                                <span className="font-jakarta text-xs sm:text-sm font-semibold text-[#1A1A1A]/40 mb-3 block uppercase tracking-wider">
                                    {post.date}
                                </span>

                                <h3 className="font-cormorant text-2xl sm:text-[26px] font-bold text-[#1A1A1A] leading-[1.2] mb-3 group-hover:text-[#EB820F] transition-colors line-clamp-3">
                                    {post.title}
                                </h3>

                                <p className="font-jakarta text-[#1A1A1A]/60 text-sm leading-relaxed mb-6 line-clamp-2">
                                    {post.excerpt}
                                </p>

                                <div className="mt-auto flex items-center gap-2 font-outfit font-semibold text-[#EB820F] text-sm">
                                    Leer artículo
                                    <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}
