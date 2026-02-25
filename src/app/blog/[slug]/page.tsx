import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MoveLeft, Calendar, Clock, User } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";

/* ── Blog "database" ── */
const POSTS: Record<string, {
    title: string;
    date: string;
    author: string;
    readingTime: string;
    category: string;
    image: string;
    sections: { type: "p" | "h3" | "ul"; content: string; items?: string[] }[];
}> = {
    "oportunidad-historica-299": {
        title: "Oportunidad Histórica en Ecuador: Tu Primera Vivienda con la Nueva Tasa del 2,99%",
        date: "27 de Enero de 2026",
        author: "Summer Inversiones",
        readingTime: "3 min",
        category: "Noticias del Sector",
        image: "/credito-299.jpg", // The user will place the image in public/credito-299.jpg
        sections: [
            {
                type: "p",
                content: "El sueño de tener tu casa propia en Gualaquiza nunca ha estado tan cerca. En un anuncio histórico realizado este 27 de enero de 2026, el Presidente Noboa ha puesto a disposición de los ecuatorianos la tasa de interés hipotecaria más baja registrada en la historia del país."
            },
            {
                type: "p",
                content: 'A través del Banco del Instituto Ecuatoriano de Seguridad Social (BIESS) y su programa "Credicasa" (Vivienda Premier), la tasa de interés se ha reducido drásticamente del 4,99% al 2,99%.'
            },
            {
                type: "h3",
                content: "¿Qué significa esto para ti?"
            },
            {
                type: "p",
                content: "Esta reducción no es solo un número; se traduce directamente en cuotas mensuales mucho más bajas y accesibles para las familias que buscan adquirir su primera vivienda. Es una medida diseñada para facilitar el acceso a un hogar digno y, al mismo tiempo, dinamizar la economía nacional y el sector de la construcción."
            },
            {
                type: "h3",
                content: 'Detalles del Crédito "Vivienda Premier" al 2,99%'
            },
            {
                type: "p",
                content: "Este crédito está enfocado exclusivamente para tu primera vivienda, la cual debe ser nueva y de primer uso, y contar con más de una habitación. Las condiciones financieras son muy favorables:"
            },
            {
                type: "ul",
                content: "",
                items: [
                    "Monto de Financiamiento: Hasta USD 50.000.",
                    "Valor de la Vivienda: Aplica para viviendas con un avalúo comercial de hasta USD 55.049 (equivalente a 114,21 Salarios Básicos Unificados).",
                    "Posibilidad del 100%: Si el avalúo del inmueble es igual o menor a USD 50.000, el financiamiento puede cubrir el 100% del valor."
                ]
            },
            {
                type: "h3",
                content: "¿Quiénes pueden aplicar? Requisitos Clave"
            },
            {
                type: "p",
                content: "El BIESS ha establecido requisitos claros para afiliados y jubilados que deseen beneficiarse de esta tasa histórica. Un punto importante es que los ingresos familiares no deben superar los USD 1.527,94 mensuales (3,17 SBU)."
            },
            {
                type: "p",
                content: "Según tu situación de afiliación, debes cumplir con:"
            },
            {
                type: "ul",
                content: "",
                items: [
                    "Afiliados bajo relación de dependencia: Mínimo 36 aportaciones en total, de las cuales las 13 últimas deben ser consecutivas.",
                    "Afiliados voluntarios: 36 aportaciones consecutivas.",
                    "Jubilados: Contar con pensión jubilar vigente.",
                    "Afiliados con discapacidad: Mínimo 18 aportaciones en total."
                ]
            },
            {
                type: "h3",
                content: "Es el Momento de Invertir en Gualaquiza"
            },
            {
                type: "p",
                content: "Esta decisión marca un hito en el sistema financiero del Ecuador. Si has estado esperando el momento perfecto para invertir en tu patrimonio familiar en Gualaquiza, ese momento es ahora. Las condiciones actuales son irrepetibles."
            },
            {
                type: "p",
                content: "Te recomendamos verificar inmediatamente tu precalificación en el sitio web del BIESS para saber si aplicas a este beneficio histórico."
            }
        ]
    }
};

type Props = {
    params: Promise<{ slug: string }>
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = POSTS[slug];
    if (!post) return { title: "Not Found" };
    return { title: `${post.title} | Summer Inversiones Blog` };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = POSTS[slug];

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white selection:bg-[#EB820F]/20 selection:text-[#1A1A1A]">
            <Header />

            {/* ── HERO ── */}
            <section className="pt-32 pb-8 sm:pt-40 sm:pb-12 bg-[#FAFAF8] px-5 sm:px-6 md:px-12">
                <div className="container mx-auto max-w-4xl">
                    <Link
                        href="/#blog"
                        className="inline-flex items-center gap-2 text-[#1A1A1A]/40 text-sm font-jakarta hover:text-[#EB820F] transition-colors mb-8"
                    >
                        <MoveLeft className="w-4 h-4" />
                        Volver al Blog
                    </Link>

                    <div className="mb-6">
                        <span className="inline-block bg-[#EB820F]/10 text-[#EB820F] font-outfit text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                            {post.category}
                        </span>

                        <h1 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] leading-[1.15]">
                            {post.title}
                        </h1>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 font-jakarta text-sm text-[#1A1A1A]/60 pb-8 border-b border-[#2F4F3E]/10">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {post.readingTime}
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            {post.author}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CONTENT ── */}
            <article className="py-12 sm:py-16 px-5 sm:px-6 md:px-12 bg-white">
                <div className="container mx-auto max-w-4xl">

                    {/* Featured Image */}
                    <div className="mb-12 sm:mb-16 w-full rounded-[2rem] overflow-hidden shadow-2xl relative">
                        <div className="aspect-[16/9] w-full relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2rem]" />
                    </div>

                    {/* Rendered Content */}
                    <div className="space-y-6">
                        {post.sections.map((section, idx) => {
                            if (section.type === "h3") {
                                return (
                                    <h3 key={idx} className="font-cormorant text-2xl sm:text-3xl font-bold text-[#1A1A1A] mt-10 mb-4">
                                        {section.content}
                                    </h3>
                                );
                            }
                            if (section.type === "ul" && section.items) {
                                return (
                                    <ul key={idx} className="space-y-3 pl-5">
                                        {section.items.map((item, iIdx) => {
                                            const colonIdx = item.indexOf(":");
                                            if (colonIdx > -1) {
                                                return (
                                                    <li key={iIdx} className="font-jakarta text-[#1A1A1A]/70 text-base sm:text-lg leading-relaxed list-disc marker:text-[#EB820F]">
                                                        <strong className="text-[#1A1A1A] font-bold">{item.slice(0, colonIdx + 1)}</strong>
                                                        {item.slice(colonIdx + 1)}
                                                    </li>
                                                );
                                            }
                                            return (
                                                <li key={iIdx} className="font-jakarta text-[#1A1A1A]/70 text-base sm:text-lg leading-relaxed list-disc marker:text-[#EB820F]">
                                                    {item}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                );
                            }
                            return (
                                <p key={idx} className="font-jakarta text-[#1A1A1A]/70 text-base sm:text-lg leading-relaxed">
                                    {section.content}
                                </p>
                            );
                        })}
                    </div>

                    {/* Footer CTA */}
                    <div className="mt-20 pt-10 border-t border-[#2F4F3E]/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/logo.png" alt="Summer" className="h-8 object-contain" />
                            <p className="font-outfit font-semibold text-[#1A1A1A]">Inteligencia Inmobiliaria</p>
                        </div>
                        <Link
                            href="/propiedades"
                            className="bg-[#2F4F3E] text-white px-8 py-3.5 rounded-full font-jakarta font-bold text-sm hover:scale-[1.02] transition-transform shadow-lg shadow-[#2F4F3E]/20"
                        >
                            Ver propiedades disponibles
                        </Link>
                    </div>

                </div>
            </article>

            <Footer />
        </main>
    );
}
