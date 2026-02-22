"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Maximize, ArrowUpRight } from "lucide-react";

const PROPERTIES = [
    {
        id: 1,
        title: "Valle Escondido Residencial",
        type: "Terreno Premium",
        location: "Norte, Mérida",
        price: "$1,250,000",
        sqm: "450",
        image: "https://images.unsplash.com/photo-1493491139845-016a4a04d69a?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 2,
        title: "Casa Ámbar Contemporánea",
        type: "Casa Lista",
        location: "Cholul, Mérida",
        price: "$4,850,000",
        sqm: "320",
        image: "https://images.unsplash.com/photo-1598928506312-3bfa7568f568?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "Lotes Oasis de la Ceiba",
        type: "Terreno Inversión",
        location: "Conkal, Mérida",
        price: "$850,000",
        sqm: "300",
        image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?q=80&w=800&auto=format&fit=crop",
    }
];

export default function FeaturedProperties() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            gsap.from(".prop-card", {
                y: 80,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 75%",
                },
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="py-24 bg-[#FAFAFA] relative" id="proyectos">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="font-outfit font-bold text-4xl md:text-5xl text-[#2F4F3E] mb-4">
                            Oportunidades de <span className="font-cormorant italic text-[#EB820F]">Plusvalía</span>
                        </h2>
                        <p className="font-jakarta text-[#2F4F3E]/70 text-lg">
                            Explora nuestra selección de propiedades diseñadas para multiplicar tu capital y ofrecer un estilo de vida inigualable.
                        </p>
                    </div>
                    <button className="flex-shrink-0 border border-[#2F4F3E]/20 text-[#2F4F3E] px-6 py-3 rounded-full hover:bg-[#2F4F3E] hover:text-white transition-colors duration-300 font-jakarta font-medium">
                        Ver todo el portafolio
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROPERTIES.map((prop) => (
                        <div key={prop.id} className="prop-card group bg-white rounded-3xl overflow-hidden hover:shadow-[0_20px_40px_rgba(47,79,62,0.08)] transition-shadow duration-500 border border-gray-100 flex flex-col">
                            <div className="relative h-[300px] overflow-hidden">
                                <img
                                    src={prop.image}
                                    alt={prop.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-xs font-jakarta font-semibold text-[#2F4F3E]">
                                    {prop.type}
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="font-outfit text-2xl font-semibold text-[#2F4F3E] mb-2">{prop.title}</h3>

                                <div className="flex items-center gap-2 text-[#2F4F3E]/60 text-sm font-jakarta mb-6">
                                    <MapPin className="w-4 h-4" />
                                    <span>{prop.location}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-8 pt-6 border-t border-gray-100">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-[#2F4F3E]/50 font-jakarta uppercase tracking-wider mb-1">Precio desde</span>
                                        <span className="font-mono text-xl font-medium text-[#2F4F3E]">{prop.price}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-[#2F4F3E]/50 font-jakarta uppercase tracking-wider mb-1">Superficie</span>
                                        <div className="flex items-center gap-1 font-mono text-xl font-medium text-[#2F4F3E]">
                                            <Maximize className="w-4 h-4 text-[#EB820F]" />
                                            <span>{prop.sqm} m²</span>
                                        </div>
                                    </div>
                                </div>

                                <button className="mt-auto relative overflow-hidden w-full group/btn bg-[#2F4F3E]/5 text-[#2F4F3E] py-4 rounded-xl flex items-center justify-center gap-2 font-jakarta font-medium transition-colors hover:text-white">
                                    <span className="relative z-10 flex items-center gap-2 group-hover/btn:scale-105 transition-transform">
                                        Ver Detalle <ArrowUpRight className="w-4 h-4" />
                                    </span>
                                    <div className="absolute inset-0 translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 ease-out bg-[#EB820F]" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
