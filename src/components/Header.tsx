"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Inicio", href: "#inicio" },
        { name: "Propiedades", href: "/propiedades" },
        { name: "Terrenos", href: "#terrenos" },
        { name: "Proyectos", href: "#proyectos" },
        { name: "Nosotros", href: "#nosotros" },
        { name: "Contacto", href: "#contacto" },
    ];

    return (
        <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 xl:px-8">
            {/* The Floating Pill - Always visible */}
            <div className="relative flex items-center justify-between w-full max-w-6xl rounded-full px-6 py-3 transition-all duration-400 ease-out border bg-white/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(47,79,62,0.12)] border-[#2F4F3E]/10">

                {/* Logo */}
                <Link href="/" className="flex items-center group z-50">
                    <img
                        src="/logo.png"
                        alt="Summer Inversiones Logo"
                        className="h-9 md:h-10 object-contain transition-all duration-500 group-hover:scale-105"
                    />
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex items-center gap-7 desktop-nav font-jakarta font-medium text-[13px] tracking-wide uppercase text-[#1A1A1A]">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="group relative py-2"
                        >
                            <span className="relative z-10">{link.name}</span>
                            {/* Animated underline from center outwards */}
                            <span className="absolute left-1/2 bottom-0 w-0 h-[2px] -translate-x-1/2 transition-all duration-300 ease-out group-hover:w-full bg-[#2F4F3E]"></span>
                        </Link>
                    ))}
                </nav>

                {/* CTA & Mobile Toggle */}
                <div className="flex items-center gap-4 z-50">
                    <button className="hidden sm:flex items-center justify-center bg-[#EB820F] text-white px-7 py-3 rounded-full font-jakarta font-bold text-sm hover:scale-[1.03] transition-transform duration-300 overflow-hidden relative group">
                        <span className="relative z-10 transition-colors group-hover:text-white">Contáctanos</span>
                        {/* Internal sliding layer for elegant color transition */}
                        <div className="absolute inset-0 bg-[#c96c0b] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </button>

                    <button
                        className="lg:hidden p-2 rounded-full transition-colors text-[#1A1A1A]"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown Capsule */}
            <div className={`fixed inset-x-4 top-20 max-w-md mx-auto rounded-3xl bg-white/95 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-400 ease-in-out origin-top border border-[#2F4F3E]/10 lg:hidden ${mobileMenuOpen ? 'opacity-100 scale-y-100 translate-y-0' : 'opacity-0 scale-y-95 -translate-y-4 pointer-events-none'
                }`}>
                <div className="flex flex-col p-6 gap-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="font-outfit text-xl font-medium text-[#1A1A1A] p-3 hover:text-[#EB820F] transition-colors border-b border-gray-100 last:border-0"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button className="mt-4 w-full relative overflow-hidden group bg-[#EB820F] text-white px-6 py-4 rounded-full font-jakarta font-bold text-center transition-all">
                        <span className="relative z-10">Contáctanos</span>
                        <div className="absolute inset-0 bg-[#c96c0b] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </button>
                </div>
            </div>
        </header>
    );
}
