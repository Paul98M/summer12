"use client";

import { useState } from "react";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
    {
        id: 1,
        name: "Alejandro Garza",
        role: "Inversionista Inmobiliario",
        quote: "La precisión y transparencia de Summer Inversiones superó mis expectativas. Su enfoque analítico para demostrar la plusvalía de sus terrenos me dio la confianza para diversificar mi portafolio con ellos.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Sofía Medina",
        role: "Directora de Finanzas",
        quote: "No es simplemente comprar tierra, es adquirir un instrumento financiero con un respaldo físico inigualable. El diseño de sus propiedades asegura un retorno sólido y seguro para el patrimonio familiar.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Roberto Velez",
        role: "Empresario Emprendedor",
        quote: "Lo que más valoro es su filosofía de 'Patrimonio Vivo'. Cada terreno que he adquirido con Summer se siente como una pieza curada de lujo que continúa creciendo exponencialmente en valor.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256&auto=format&fit=crop"
    }
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="py-24 bg-[#FAFAFA] relative overflow-hidden text-center">
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <Quote className="w-16 h-16 text-[#EB820F]/20 mx-auto mb-12 rotate-180" />

                <div className="relative h-[250px] md:h-[200px] max-w-4xl mx-auto">
                    {TESTIMONIALS.map((t, i) => (
                        <div
                            key={t.id}
                            className={`absolute top-0 left-0 w-full transition-all duration-700 ease-in-out ${i === activeIndex
                                    ? "opacity-100 translate-x-0 scale-100 relative z-10"
                                    : "opacity-0 absolute scale-95 pointer-events-none"
                                }`}
                        >
                            <p className="font-cormorant italic text-3xl md:text-5xl text-[#2F4F3E] leading-relaxed mb-12">
                                "{t.quote}"
                            </p>

                            <div className="flex flex-col items-center justify-center gap-4">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    className="w-16 h-16 rounded-full object-cover shadow-lg border-2 border-white"
                                />
                                <div>
                                    <h4 className="font-outfit font-bold text-lg text-[#2F4F3E]">{t.name}</h4>
                                    <span className="font-jakarta text-sm text-[#2F4F3E]/60">{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center gap-3 mt-12 md:mt-20">
                    {TESTIMONIALS.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`h-2 transition-all duration-500 rounded-full ${i === activeIndex ? "w-8 bg-[#EB820F]" : "w-2 bg-[#2F4F3E]/20 hover:bg-[#2F4F3E]/40"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
