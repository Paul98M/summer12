"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-white/80 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.05)] py-4"
                    : "bg-white py-6"
                }`}
        >
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <Leaf className="w-8 h-8 text-[#2F4F3E] transition-transform duration-500 group-hover:scale-110" />
                    <span className="font-outfit font-bold text-2xl tracking-tight text-[#2F4F3E] group-hover:text-[#EB820F] transition-colors duration-500">
                        Summer
                    </span>
                </Link>
                <nav className="hidden md:flex gap-10 items-center font-jakarta font-medium text-sm text-[#2F4F3E]/80">
                    <Link href="#proyectos" className="hover:text-[#EB820F] transition-colors duration-300">Proyectos</Link>
                    <Link href="#nosotros" className="hover:text-[#EB820F] transition-colors duration-300">Nosotros</Link>
                    <Link href="#blog" className="hover:text-[#EB820F] transition-colors duration-300">Blog</Link>
                    <Link href="#contacto" className="hover:text-[#EB820F] transition-colors duration-300">Contacto</Link>
                </nav>
                <button className="bg-[#EB820F] text-white px-7 py-3 rounded-full font-jakarta font-semibold text-sm hover:scale-105 hover:shadow-[0_8px_20px_rgba(235,130,15,0.3)] transition-all duration-300 overflow-hidden relative group">
                    <span className="relative z-10 flex items-center gap-2">
                        Invertir Ahora
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </button>
            </div>
        </header>
    );
}
