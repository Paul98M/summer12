import Link from "next/link";
import { Leaf, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-12 text-[#1A1A1A]">
            <div className="container mx-auto px-5 sm:px-6 md:px-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-8 mb-12 sm:mb-20">

                    {/* Brand */}
                    <div className="lg:pr-8">
                        <Link href="/" className="flex items-center mb-6 cursor-pointer">
                            <img src="/logo.png" alt="Summer Inversiones Logo" className="h-12 object-contain" />
                        </Link>
                        <p className="font-jakarta text-[#1A1A1A]/60 text-sm leading-relaxed mb-8">
                            Summer es una startup que dinamiza las oportunidades inmobiliarias y vehiculares de una manera segura, inteligente y eficiente. El mundo está lleno de oportunidades, aprovéchalas.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-[#2F4F3E]/10 flex items-center justify-center hover:bg-[#2F4F3E] hover:text-white transition-colors duration-300">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-[#2F4F3E]/10 flex items-center justify-center hover:bg-[#2F4F3E] hover:text-white transition-colors duration-300">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-[#2F4F3E]/10 flex items-center justify-center hover:bg-[#2F4F3E] hover:text-white transition-colors duration-300">
                                <Twitter className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h4 className="font-outfit font-bold text-lg mb-6">Vende con nosotros</h4>
                        <ul className="space-y-4 font-jakarta text-sm text-[#1A1A1A]/70">
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Acompañamiento completo en la venta de tu bien</Link></li>
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Tasamiento de tu inmueble</Link></li>
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Publicación de un bien</Link></li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="font-outfit font-bold text-lg mb-6">Información</h4>
                        <ul className="space-y-4 font-jakarta text-sm text-[#1A1A1A]/70">
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Términos y condiciones</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-outfit font-bold text-lg mb-6">Contactos</h4>
                        <address className="not-italic font-jakarta text-sm text-[#1A1A1A]/70 leading-relaxed mb-6">
                            Calle Cuenca & Gualaquiza<br />
                        </address>
                        <a href="tel:0980046405" className="font-jakarta text-sm font-semibold hover:text-[#EB820F] transition-colors block mb-2">
                            0980046405 / 0986184242
                        </a>
                        <a href="tel:072780025" className="font-jakarta text-sm font-semibold hover:text-[#EB820F] transition-colors block mb-4">
                            072780025
                        </a>
                        <a href="mailto:summerinversionesinteligentes@gmail.com" className="font-jakarta text-sm font-semibold hover:text-[#EB820F] transition-colors block text-wrap break-all">
                            summerinversionesinteligentes@gmail.com
                        </a>
                    </div>

                </div>

                <div className="pt-8 border-t border-[#2F4F3E]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-jakarta text-[#1A1A1A]/50">
                    <p>© 2026 Summer Inversiones. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-[#1A1A1A] transition-colors">Aviso de Privacidad</Link>
                        <Link href="#" className="hover:text-[#1A1A1A] transition-colors">Términos y Condiciones</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
