"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, ArrowRight } from "lucide-react";

const CATEGORIES = ["Todos", "Casas", "Departamentos", "Terrenos"];

const PROPERTIES = [
    {
        id: 1,
        title: "Valle Escondido Residencial",
        category: "Terrenos",
        location: "Zona Norte, Mérida",
        price: "$1,250,000",
        features: "450 m² • Inversión Premium",
        image: "/terreno1-1.jpg",
    },
    {
        id: 2,
        title: "Casa Ámbar Contemporánea",
        category: "Casas",
        location: "Cholul, Mérida",
        price: "$4,850,000",
        features: "320 m² • 3 Habs • 4 Baños",
        image: "/terreno1-2.jpg",
    },
    {
        id: 3,
        title: "Vista Park Exclusivo",
        category: "Departamentos",
        location: "Santiago de Surco",
        price: "$3,200,000",
        features: "110 m² • 2 Habs • 2 Baños",
        image: "https://images.unsplash.com/photo-1598928506312-3bfa7568f568?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 4,
        title: "Lotes Oasis de la Ceiba",
        category: "Terrenos",
        location: "Conkal, Mérida",
        price: "$850,000",
        features: "300 m² • Área Verde",
        image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?q=80&w=800&auto=format&fit=crop",
    }
];

export default function FeaturedProperties() {
    const container = useRef<HTMLDivElement>(null);
    const [activeCategory, setActiveCategory] = useState("Todos");

    // Filter properties based on selected category
    const filteredProps = activeCategory === "Todos"
        ? PROPERTIES
        : PROPERTIES.filter(p => p.category === activeCategory);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Refresh animation when category changes
        const ctx = gsap.context(() => {
            gsap.fromTo(".prop-card",
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: container.current,
                        start: "top 80%",
                    },
                }
            );
        }, container);

        return () => ctx.revert();
    }, [activeCategory]);

    return (
        <section ref={container} className="py-32 bg-white relative" id="proyectos">
            <div className="container mx-auto px-6 md:px-12">

                {/* Minimalist Header */}
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="font-outfit font-bold text-4xl md:text-5xl text-[#2F4F3E] mb-4 tracking-tight">
                        Propiedades <span className="font-cormorant italic font-normal">Destacadas</span>
                    </h2>
                    <p className="font-jakarta text-[#2F4F3E]/60 text-lg max-w-2xl">
                        Descubre nuestra selección curada de residencias y terrenos que definen la plusvalía y el buen vivir.
                    </p>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {CATEGORIES.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2.5 rounded-full font-jakarta text-sm font-medium transition-colors duration-300 ${activeCategory === category
                                ? "bg-[#2F4F3E] text-white"
                                : "bg-gray-50 text-[#2F4F3E]/70 hover:bg-gray-100"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProps.map((prop) => (
                        <a key={prop.id} href="#" className="prop-card group block cursor-pointer">
                            {/* Image Container with rounded borders */}
                            <div className="relative h-[260px] rounded-2xl overflow-hidden mb-6 bg-gray-100">
                                <img
                                    src={prop.image}
                                    alt={prop.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {/* Optional: A subtle gradient overlay if needed, or keep it pure clean */}
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            {/* Minimal Text Layout */}
                            <div>
                                <h3 className="font-outfit text-xl font-bold text-[#2F4F3E] mb-1 group-hover:text-[#EB820F] transition-colors">{prop.title}</h3>

                                <div className="flex items-center gap-1.5 text-[#2F4F3E]/60 text-sm font-jakarta mb-3">
                                    <MapPin className="w-4 h-4" />
                                    <span>{prop.location}</span>
                                </div>

                                <p className="font-jakarta text-[#2F4F3E]/60 text-sm mb-4">
                                    {prop.features}
                                </p>

                                <span className="font-outfit text-2xl font-bold text-[#2F4F3E] italic">
                                    {prop.price}
                                </span>
                            </div>
                        </a>
                    ))}
                </div>

                {/* View All Button */}
                <div className="mt-20 flex justify-center">
                    <button className="w-12 h-12 rounded-full border border-[#2F4F3E]/20 flex items-center justify-center hover:bg-[#2F4F3E] hover:text-white transition-all duration-300 group">
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

            </div>
        </section>
    );
}


