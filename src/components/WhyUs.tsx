"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

export default function WhyUs() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            // Split layout animation
            gsap.from(".why-text", {
                y: 100,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 70%",
                },
            });

            gsap.from(".why-image", {
                scale: 0.8,
                opacity: 0,
                duration: 1.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 60%",
                },
            });

            // Image scale inside container
            gsap.to(".why-img-inner", {
                scale: 1.1,
                scrollTrigger: {
                    trigger: container.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                }
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="py-16 sm:py-24 lg:py-32 bg-white relative overflow-hidden" id="nosotros">
            <div className="container mx-auto px-5 sm:px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-8 items-center">

                    <div className="max-w-xl">
                        <h4 className="why-text text-[#EB820F] font-jakarta font-semibold tracking-wider uppercase text-sm mb-6">
                            Por Qué Summer Inversiones
                        </h4>
                        <h2 className="why-text font-outfit font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#2F4F3E] leading-[1.1] mb-6 sm:mb-8">
                            No solo vendemos propiedades. <br />
                            <span className="font-cormorant italic font-medium text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#2F4F3E]/80">
                                Construimos patrimonio sólido.
                            </span>
                        </h2>
                        <p className="why-text font-jakarta text-[#2F4F3E]/70 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10">
                            Transformamos la visión de inversión tradicional en un instrumento digital y físico de alta plusvalía. Seleccionamos cuidadosamente desarrollos excepcionales en zonas de alto crecimiento para asegurar el futuro de tu familia.
                        </p>

                        <button className="why-text group flex items-center gap-3 bg-[#2F4F3E] hover:bg-[#EB820F] text-white px-8 py-4 rounded-full transition-colors duration-500 font-jakarta font-medium">
                            Conoce nuestra filosofía
                            <div className="bg-white/20 p-2 rounded-full overflow-hidden relative">
                                <ArrowUpRight className="w-4 h-4 text-white relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </div>
                        </button>
                    </div>

                    <div className="relative h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] w-full lg:w-[110%] why-image justify-self-end">
                        <div
                            className="absolute inset-0 overflow-hidden"
                            style={{ borderRadius: "50% 0 50% 50% / 50% 0 100% 50%" }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop"
                                alt="Arquitectura orgánica y paisajes"
                                className="why-img-inner w-full h-full object-cover scale-100 origin-center"
                            />
                            <div className="absolute inset-0 bg-[#2F4F3E]/10" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
