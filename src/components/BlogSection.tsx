"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight } from "lucide-react";

const BLOG_POSTS = [
    {
        id: 1,
        category: "Investments",
        title: "Por qué invertir en tierra es la decisión más inteligente en 2026",
        excerpt: "Descubre los factores macroeconómicos que están impulsando la plusvalía en mercados emergentes de alta demanda.",
        image: "https://images.unsplash.com/photo-1493491139845-016a4a04d69a?q=80&w=800&auto=format&fit=crop",
        date: "Octubre 12, 2026",
        readingTime: "5 min"
    },
    {
        id: 2,
        category: "Architecture",
        title: "Arquitectura orgánica: Cuando el lujo se funde con la naturaleza",
        excerpt: "El diseño biofílico no es solo una tendencia, es un requisito indispensable para propiedades de alta gama orientadas al bienestar.",
        image: "https://images.unsplash.com/photo-1598928506312-3bfa7568f568?q=80&w=800&auto=format&fit=crop",
        date: "Octubre 24, 2026",
        readingTime: "8 min"
    }
];

export default function BlogSection() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            gsap.from(".blog-card", {
                y: 50,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 70%",
                }
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="py-24 bg-white" id="blog">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-xl">
                        <h4 className="text-[#EB820F] font-jakarta font-semibold tracking-wider uppercase text-sm mb-4">
                            Intelligence Room
                        </h4>
                        <h2 className="font-outfit font-bold text-4xl md:text-5xl text-[#2F4F3E]">
                            Perspectiva <span className="font-cormorant italic font-medium">Inmobiliaria</span>
                        </h2>
                    </div>
                    <a href="#" className="group flex items-center gap-2 font-jakarta font-semibold text-[#2F4F3E] hover:text-[#EB820F] transition-colors border-b border-[#2F4F3E]/20 hover:border-[#EB820F] pb-1">
                        Leer todos los artículos
                        <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {BLOG_POSTS.map(post => (
                        <article key={post.id} className="blog-card group cursor-pointer">
                            <div className="relative h-[400px] rounded-[2rem] overflow-hidden mb-8">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-xs font-jakarta font-bold tracking-wider uppercase text-[#2F4F3E]">
                                    {post.category}
                                </div>
                            </div>

                            <div className="pr-4">
                                <div className="flex items-center gap-4 text-[#2F4F3E]/50 font-mono text-sm mb-4">
                                    <span>{post.date}</span>
                                    <span className="w-1 h-1 rounded-full bg-[#EB820F]" />
                                    <span>{post.readingTime} read</span>
                                </div>

                                <h3 className="font-outfit font-bold text-2xl lg:text-3xl text-[#2F4F3E] mb-4 group-hover:text-[#EB820F] transition-colors duration-300 leading-tight">
                                    {post.title}
                                </h3>

                                <p className="font-jakarta text-[#2F4F3E]/70 text-lg leading-relaxed mb-6 line-clamp-2">
                                    {post.excerpt}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
