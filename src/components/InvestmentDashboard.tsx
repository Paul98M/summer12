"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, PieChart, Info, Building2 } from "lucide-react";

export default function InvestmentDashboard() {
    const container = useRef<HTMLDivElement>(null);
    const valRef = useRef<HTMLDivElement>(null);
    const unitsRef = useRef<HTMLDivElement>(null);

    const [simulatorValue, setSimulatorValue] = useState(1500000);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const formatCurrency = (val: number) => {
            return "$" + val.toLocaleString("en-US", { maximumFractionDigits: 0 });
        };

        const ctx = gsap.context(() => {
            // Counter animation for Valorización
            const valObj = { value: 0 };
            gsap.to(valObj, {
                value: 1250000,
                duration: 2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                },
                onUpdate: () => {
                    if (valRef.current) valRef.current.innerText = formatCurrency(Math.floor(valObj.value));
                }
            });

            // Counter animation for Units
            const unitsObj = { value: 50 };
            gsap.to(unitsObj, {
                value: 12,
                duration: 2.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                },
                onUpdate: () => {
                    if (unitsRef.current) unitsRef.current.innerText = Math.floor(unitsObj.value).toString();
                }
            });

            // Animate the cards
            gsap.from(".dash-card", {
                y: 60,
                opacity: 0,
                duration: 1.2,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 75%",
                }
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="py-24 bg-[#2F4F3E] relative overflow-hidden text-white clip-path-curve-bottom">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2000&auto=format&fit=crop')] opacity-5 mix-blend-overlay pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 relative z-10 pb-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-outfit font-bold text-4xl md:text-5xl mb-6">
                        Inteligencia <span className="font-cormorant italic text-[#EB820F] font-medium">Financiera</span>
                    </h2>
                    <p className="font-jakarta text-white/70 text-lg">
                        Monitorea el crecimiento de tu inversión con métricas reales y proyecciones de alta precisión basadas en el comportamiento del mercado premium.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Card 1: Valorización */}
                    <div className="dash-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 pb-10 flex flex-col relative group overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#EB820F] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="flex items-center gap-3 mb-10 text-white/50 font-jakarta font-medium">
                            <TrendingUp className="w-5 h-5 text-[#EB820F]" />
                            Valorización Histórica (Anual)
                        </div>

                        <div className="mt-auto">
                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="font-outfit text-5xl font-bold" ref={valRef}>$0</span>
                                <span className="text-[#EB820F] font-jakarta font-bold">+18.5%</span>
                            </div>
                            <p className="text-white/40 font-jakarta text-sm">Promedio de aumento en los últimos 3 años en zonas prime.</p>
                        </div>
                    </div>

                    {/* Card 2: Unidades */}
                    <div className="dash-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 pb-10 flex flex-col relative group overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="flex items-center gap-3 mb-10 text-white/50 font-jakarta font-medium">
                            <Building2 className="w-5 h-5 text-white/80" />
                            Disponibilidad Exclusiva
                        </div>

                        <div className="mt-auto flex items-center justify-between">
                            <div>
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="font-outfit text-7xl font-bold text-[#EB820F]" ref={unitsRef}>50</span>
                                    <span className="text-white/40 font-jakarta font-medium text-lg">/ 50</span>
                                </div>
                                <p className="text-white/40 font-jakarta text-sm">Unidades prime restantes en fase actual.</p>
                            </div>

                            <div className="w-24 h-24 rounded-full border-[6px] border-[#EB820F]/20 border-t-[#EB820F] flex items-center justify-center rotate-[-45deg]">
                                <div className="w-16 h-16 rounded-full bg-[#EB820F]/10 flex items-center justify-center rotate-[45deg]">
                                    <span className="font-mono text-xs font-bold text-[#EB820F]">24%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Simulador */}
                    <div className="dash-card bg-white rounded-[2rem] p-8 flex flex-col relative group overflow-hidden text-[#2F4F3E]">
                        <div className="flex items-center justify-between mb-8 text-[#2F4F3E]/60 font-jakarta font-medium">
                            <div className="flex items-center gap-3">
                                <PieChart className="w-5 h-5 text-[#2F4F3E]" />
                                Simulador de Retorno
                            </div>
                            <Info className="w-4 h-4 cursor-pointer hover:text-[#EB820F] transition-colors" />
                        </div>

                        <div className="flex-grow">
                            <p className="text-sm font-jakarta text-[#2F4F3E]/70 mb-4">Monto de Inversión Inicial</p>
                            <div className="bg-[#FAFAFA] rounded-xl p-4 font-mono text-3xl font-bold mb-6 border border-gray-100">
                                ${simulatorValue.toLocaleString()}
                            </div>

                            <input
                                type="range"
                                min="500000"
                                max="5000000"
                                step="50000"
                                value={simulatorValue}
                                onChange={(e) => setSimulatorValue(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#EB820F] mb-8"
                            />

                            <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                                <div>
                                    <p className="text-xs font-jakarta text-[#2F4F3E]/50 uppercase tracking-widest mb-1">ROI Proyectado (5 años)</p>
                                    <p className="font-outfit text-3xl font-bold text-[#2F4F3E]">
                                        ${(simulatorValue * 1.65).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                    </p>
                                </div>
                                <div className="bg-[#EB820F]/10 text-[#EB820F] px-4 py-2 rounded-lg font-jakarta font-bold text-sm">
                                    +65%
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
