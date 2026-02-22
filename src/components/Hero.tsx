"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowLeft } from "lucide-react";

const IMAGES = [
    "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2560&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1493491139845-016a4a04d69a?q=80&w=2560&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1598928506312-3bfa7568f568?q=80&w=2560&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?q=80&w=2560&auto=format&fit=crop"
];

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const container = useRef<HTMLDivElement>(null);
    const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
    const textRefs = useRef<(HTMLDivElement | null)[]>([]);
    const title1Ref = useRef<HTMLHeadingElement>(null);
    const title2Ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Reveal animations for text
            gsap.fromTo(
                title1Ref.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.2 }
            );
            gsap.fromTo(
                title2Ref.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.4 }
            );

            // Initialize images scale
            imageRefs.current.forEach((img, index) => {
                if (img) {
                    gsap.set(img, { scale: index === currentIndex ? 1 : 1.1, opacity: index === currentIndex ? 1 : 0 });
                }
            });
        }, container);

        return () => ctx.revert();
    }, []);

    const changeSlide = (newIndex: number) => {
        if (newIndex === currentIndex) return;

        const ctx = gsap.context(() => {
            const currentImg = imageRefs.current[currentIndex];
            const nextImg = imageRefs.current[newIndex];

            if (currentImg && nextImg) {
                // Fade out current
                gsap.to(currentImg, {
                    opacity: 0,
                    scale: 1.05,
                    duration: 1.2,
                    ease: "power2.inOut",
                    zIndex: 1
                });

                // Fade in next
                gsap.fromTo(nextImg,
                    { opacity: 0, scale: 1.1 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 1.2,
                        ease: "power2.inOut",
                        zIndex: 2,
                        onStart: () => setCurrentIndex(newIndex)
                    }
                );
            }
        }, container);

        return () => ctx.revert();
    };

    const nextSlide = () => changeSlide((currentIndex + 1) % IMAGES.length);
    const prevSlide = () => changeSlide((currentIndex - 1 + IMAGES.length) % IMAGES.length);

    return (
        <section
            ref={container}
            className="relative h-screen min-h-[800px] w-full bg-[#2F4F3E] overflow-hidden"
        >
            {/* Background Images */}
            <div className="absolute inset-0 w-full h-full clip-path-curve-bottom pointer-events-none pb-20">
                <div className="relative w-full h-full bg-black">
                    {IMAGES.map((src, idx) => (
                        <img
                            key={idx}
                            ref={el => { imageRefs.current[idx] = el; }}
                            src={src}
                            alt={`Property ${idx + 1}`}
                            className="absolute inset-0 w-full h-full object-cover opacity-0"
                            style={{ zIndex: idx === 0 ? 2 : 1 }}
                        />
                    ))}
                    <div className="absolute inset-0 bg-black/40 mix-blend-multiply z-10" />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10" />
                </div>
            </div>

            {/* Content */}
            <div className="relative z-20 container mx-auto px-6 md:px-12 h-full flex flex-col justify-center pb-32 pt-24">
                <div className="max-w-4xl text-white">
                    <h1 className="flex flex-col gap-2 relative">
                        <span ref={title1Ref} className="font-outfit font-medium text-4xl md:text-5xl lg:text-7xl leading-tight opacity-0">
                            La Tierra en la que <span className="font-cormorant italic text-[#EB820F]">Inviertes</span>
                        </span>
                        <span ref={title2Ref} className="font-outfit font-bold text-5xl md:text-6xl lg:text-8xl leading-none opacity-0">
                            Se convierte en <br /> <span className="text-white/90">Patrimonio Vivo</span>
                        </span>
                    </h1>

                    <div className="mt-12 flex flex-col sm:flex-row gap-6">
                        <button className="bg-[#EB820F] text-white px-8 py-4 rounded-full font-jakarta font-semibold text-sm hover:scale-105 hover:shadow-[0_8px_30px_rgba(235,130,15,0.4)] transition-all duration-300">
                            Descubrir Terrenos
                        </button>
                        <button className="border border-white/30 text-white px-8 py-4 rounded-full font-jakarta font-semibold text-sm hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm">
                            Conocer Casas
                        </button>
                    </div>
                </div>

                {/* Custom Controls */}
                <div className="absolute bottom-40 right-6 md:right-12 flex items-center gap-6">
                    <div className="flex gap-3">
                        {IMAGES.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => changeSlide(idx)}
                                className={`h-1.5 transition-all duration-500 rounded-full ${idx === currentIndex ? "w-10 bg-[#EB820F]" : "w-4 bg-white/40 hover:bg-white/70"
                                    }`}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={prevSlide}
                            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/50 transition-all font-light group backdrop-blur-md"
                        >
                            <ArrowLeft className="text-white w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/50 transition-all font-light group backdrop-blur-md text-white"
                        >
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
