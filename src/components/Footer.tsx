import Link from "next/link";
import { Leaf, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white pt-24 pb-12 text-[#2F4F3E]">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">

                    {/* Brand */}
                    <div className="lg:pr-8">
                        <Link href="/" className="flex items-center gap-2 mb-6 cursor-pointer">
                            <Leaf className="w-8 h-8 text-[#2F4F3E]" />
                            <span className="font-outfit font-bold text-2xl tracking-tight text-[#2F4F3E]">
                                Summer
                            </span>
                        </Link>
                        <p className="font-jakarta text-[#2F4F3E]/60 text-sm leading-relaxed mb-8">
                            Inmobiliaria orgánica de alta gama. Seleccionamos el futuro y construimos el patrimonio vivo de tu familia.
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
                        <h4 className="font-outfit font-bold text-lg mb-6">Proyectos</h4>
                        <ul className="space-y-4 font-jakarta text-sm text-[#2F4F3E]/70">
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Terrenos Premium</Link></li>
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Casas Contemporáneas</Link></li>
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Desarrollos Sustentables</Link></li>
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Comercial</Link></li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="font-outfit font-bold text-lg mb-6">Acerca de Summer</h4>
                        <ul className="space-y-4 font-jakarta text-sm text-[#2F4F3E]/70">
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Nuestra Filosofía</Link></li>
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Sustentabilidad</Link></li>
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Blog & Noticias</Link></li>
                            <li><Link href="#" className="hover:text-[#EB820F] transition-colors">Contacto Privado</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-outfit font-bold text-lg mb-6">Oficina Exclusiva</h4>
                        <address className="not-italic font-jakarta text-sm text-[#2F4F3E]/70 leading-relaxed mb-6">
                            Av. Andrés García Lavín 342<br />
                            Montecristo, 97133<br />
                            Mérida, Yucatán
                        </address>
                        <a href="mailto:hola@summerinversiones.com" className="font-jakarta text-sm font-semibold hover:text-[#EB820F] transition-colors block mb-2">
                            hola@summerinversiones.com
                        </a>
                        <a href="tel:+529991234567" className="font-jakarta text-sm font-semibold hover:text-[#EB820F] transition-colors block">
                            +52 999 123 4567
                        </a>
                    </div>

                </div>

                <div className="pt-8 border-t border-[#2F4F3E]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-jakarta text-[#2F4F3E]/50">
                    <p>© 2026 Summer Inversiones. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-[#2F4F3E] transition-colors">Aviso de Privacidad</Link>
                        <Link href="#" className="hover:text-[#2F4F3E] transition-colors">Términos y Condiciones</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
