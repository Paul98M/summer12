"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

const PROPERTIES = [
    {
        id: 1,
        image: "/terreno200m.png", // Imágen real proporcionada por el usuario
        title: "Terreno Sector Las Orquideas",
        location: "Gualaquiza",
        type: "200 m² (10×20) - Listo para construir",
        price: "$32,000",
        url: "/propiedades/1"
    },
    {
        id: 2,
        image: "/terreno1-2.jpg",
        title: "Casa Barrio Arturo Ávila",
        location: "Gualaquiza",
        type: "Casa • 200 m² • Excelente Ubicación",
        price: "$47,000",
        url: "/propiedades/2"
    },
    {
        id: 3,
        image: "/terreno21000.jpg",
        title: "Terreno Sector Sevilla",
        location: "Gualaquiza",
        type: "2210.50 m² • Cerca del aeropuerto",
        price: "$79,000",
        url: "/propiedades/3"
    },
    {
        id: 4,
        image: "/terrenochocos.png",
        title: "Terreno Sector Sevilla - 849m²",
        location: "Gualaquiza",
        type: "849 m² • Agua y Energía Eléctrica",
        price: "$60,000",
        url: "/propiedades/4"
    }
];

const AUTO_SLIDE_DURATION = 6000;

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const container = useRef<HTMLDivElement>(null);
    const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
    const contentRef = useRef<HTMLDivElement>(null);

    // Auto-slide state
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const isAnimating = useRef(false);

    // Progress bar animations
    const progressTweens = useRef<(gsap.core.Tween | null)[]>([]);

    const startTimer = useCallback((index: number) => {
        if (timerRef.current) clearInterval(timerRef.current);

        // Kill existing progress animations
        progressTweens.current.forEach(tween => tween?.kill());

        // Reset all widths to 0
        gsap.set('.slide-progress-bar', { width: "0%" });

        // Animate the active progress bar to 100%
        const activeBar = document.getElementById(`progress-${index}`);
        if (activeBar) {
            progressTweens.current[index] = gsap.to(activeBar, {
                width: "100%",
                duration: AUTO_SLIDE_DURATION / 1000,
                ease: "none"
            });
        }

        timerRef.current = setInterval(() => {
            changeSlide((index + 1) % PROPERTIES.length, true, 1);
        }, AUTO_SLIDE_DURATION);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial animation for content
            gsap.fromTo(
                contentRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
            );

            // Initialize images positions - all stack securely on top of each other, others invisible
            imageRefs.current.forEach((img, index) => {
                if (img) {
                    gsap.set(img, {
                        xPercent: 0,
                        opacity: index === currentIndex ? 1 : 0,
                        zIndex: index === currentIndex ? 2 : 1
                    });
                }
            });
        }, container);

        startTimer(0);

        return () => {
            ctx.revert();
            if (timerRef.current) clearInterval(timerRef.current);
            progressTweens.current.forEach(tween => tween?.kill());
        };
    }, []); // Run once on mount

    const changeSlide = (newIndex: number, isAuto = false, direction: 1 | -1) => {
        if (newIndex === currentIndex || isAnimating.current) return;

        isAnimating.current = true;

        if (!isAuto && timerRef.current) {
            clearInterval(timerRef.current);
            startTimer(newIndex); // Reset timer and progress on manual interaction
        } else if (isAuto) {
            startTimer(newIndex);
        }

        const ctx = gsap.context(() => {
            const currentImg = imageRefs.current[currentIndex];
            const nextImg = imageRefs.current[newIndex];

            // Animate text out and in with a gentle fade
            gsap.to(contentRef.current, {
                opacity: 0,
                y: -10,
                duration: 0.5,
                ease: "power2.inOut",
                onComplete: () => {
                    setCurrentIndex(newIndex);
                    gsap.fromTo(contentRef.current,
                        { opacity: 0, y: 10 },
                        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.1 }
                    );
                }
            });

            if (currentImg && nextImg) {
                // Crossfade images with a very subtle scale for a premium feel
                gsap.set(nextImg, { opacity: 0, scale: 1.05, zIndex: 3 });
                gsap.set(currentImg, { zIndex: 2 });

                // Fade in next
                gsap.to(nextImg, {
                    opacity: 1,
                    scale: 1,
                    duration: 1.5,
                    ease: "power2.inOut"
                });

                // Fade out current
                gsap.to(currentImg, {
                    opacity: 0,
                    scale: 0.98,
                    duration: 1.5,
                    ease: "power2.inOut",
                    onComplete: () => {
                        gsap.set(currentImg, { zIndex: 1 });
                        isAnimating.current = false;
                    }
                });
            } else {
                isAnimating.current = false;
            }
        }, container);

        return () => ctx.revert();
    };

    const nextSlide = () => changeSlide((currentIndex + 1) % PROPERTIES.length, false, 1);
    const prevSlide = () => changeSlide((currentIndex - 1 + PROPERTIES.length) % PROPERTIES.length, false, -1);

    const currentProp = PROPERTIES[currentIndex];

    return (
        <section
            ref={container}
            className="relative h-screen min-h-[600px] max-h-[900px] md:max-h-none w-full bg-[#2F4F3E] overflow-hidden"
        >
            {/* Background Images */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="relative w-full h-full bg-black">
                    {PROPERTIES.map((prop, idx) => (
                        <img
                            key={prop.id}
                            ref={el => { imageRefs.current[idx] = el; }}
                            src={prop.image}
                            alt={prop.title}
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{ opacity: 1 }}
                        />
                    ))}

                    {/* Dark gradient overlay for text legibility: Bottom and Left */}
                    <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 left-0 w-[80%] md:w-[60%] bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10 pointer-events-none" />
                </div>
            </div>

            {/* Content Area */}
            <div className="relative z-20 container mx-auto px-5 sm:px-6 md:px-12 h-full flex flex-col justify-end pb-28 sm:pb-24 md:pb-14 pt-24">
                <div ref={contentRef} className="max-w-2xl text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="w-8 h-[1px] bg-[#EB820F]"></span>
                        <span className="font-jakarta tracking-widest text-xs uppercase text-white/90 font-semibold drop-shadow-md">
                            {currentProp.type}
                        </span>
                    </div>

                    <h1 className="flex flex-col gap-1 relative">
                        {/* Scaled down text for a more elegant and readable presentation */}
                        <span className="font-outfit font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-white drop-shadow-lg">
                            {currentProp.title}
                        </span>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
                            <span className="font-cormorant italic text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white/90 drop-shadow-md">
                                {currentProp.location}
                            </span>
                            <span className="hidden sm:block h-6 w-[1px] bg-white/40"></span>
                            <span className="font-outfit text-lg sm:text-xl md:text-2xl font-semibold text-[#EB820F] drop-shadow-md">
                                {currentProp.price}
                            </span>
                        </div>
                    </h1>

                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4">
                        <Link
                            href={currentProp.url}
                            className="inline-flex items-center justify-center gap-2 bg-[#EB820F] text-white px-8 py-3.5 rounded-full font-jakarta font-semibold text-sm hover:scale-105 hover:bg-[#c96c0b] transition-all duration-300 shadow-lg w-full sm:w-auto"
                        >
                            Ver Detalles
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* Custom Controls with Progress Bars - fixed at bottom-right corner inside the image */}
                <div className="absolute bottom-5 sm:bottom-20 md:bottom-14 right-5 sm:right-6 md:right-12 flex flex-col items-end gap-3 sm:gap-4 z-30">
                    <div className="flex gap-2">
                        <button
                            onClick={prevSlide}
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 hover:border-white/70 transition-all font-light group backdrop-blur-sm shadow-md text-white"
                        >
                            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 hover:border-white/70 transition-all font-light group backdrop-blur-sm shadow-md text-white"
                        >
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Progress Bar Indicators */}
                    <div className="flex gap-2">
                        {PROPERTIES.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    if (idx > currentIndex) changeSlide(idx, false, 1);
                                    else if (idx < currentIndex) changeSlide(idx, false, -1);
                                }}
                                className="h-1.5 w-8 sm:w-12 bg-white/30 rounded-full overflow-hidden relative cursor-pointer"
                                aria-label={`Go to slide ${idx + 1}`}
                            >
                                <div
                                    id={`progress-${idx}`}
                                    className={`absolute top-0 left-0 h-full bg-[#EB820F] slide-progress-bar ${idx !== currentIndex ? 'w-0' : ''}`}
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
