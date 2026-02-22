"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            gsap.from(".cta-content", {
                y: 60,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 70%",
                }
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative py-32 bg-[#2F4F3E] text-white clip-path-curve-top -mt-20">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?q=80&w=2000&auto=format&fit=crop')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
                <h2 className="cta-content font-outfit font-bold text-5xl md:text-7xl leading-tight mb-8 max-w-4xl">
                    Haz que tu inversión <span className="font-cormorant italic text-[#EB820F]">crezca</span> desde la raíz.
                </h2>

                <p className="cta-content font-jakarta text-white/70 text-xl max-w-2xl mb-12">
                    Agendar una sesión privada con nuestros asesores patrimoniales es el primer paso hacia una decisión con altos beneficios garantizados.
                </p>

                <div className="cta-content flex flex-col sm:flex-row gap-6">
                    <button className="bg-[#EB820F] text-white px-10 py-5 rounded-full font-jakarta font-semibold hover:scale-105 hover:shadow-[0_10px_40px_rgba(235,130,15,0.4)] transition-all duration-300 flex items-center justify-center gap-3 group">
                        Agendar Asesoría
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </section>
    );
}
