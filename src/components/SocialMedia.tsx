"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ─── Declarar el custom element para TypeScript/JSX ──────────────────────────
declare module "react" {
    namespace JSX {
        interface IntrinsicElements {
            "tiktok-video": React.DetailedHTMLProps<
                React.HTMLAttributes<HTMLElement> & {
                    videoid?: string;
                    thumbnailurl?: string;
                    "data-title"?: string;
                },
                HTMLElement
            >;
        }
    }
}

// ─── Videos ──────────────────────────────────────────────────────────────────
const TIKTOK_VIDEOS = [
    {
        id: "7529668790351596856",
        username: "@summer_inversiones",
        title: "Casa en venta en el barrio manantial",
    },
    {
        id: "7519638292753632517",
        username: "@summer_inversiones",
        title: "Se vende terreno de 220 m²",
    },
];

// ─── Registrar el Custom Element (al estilo midudev) ────────────────────────
function registerTikTokVideoElement() {
    if (typeof window === "undefined") return;
    if (customElements.get("tiktok-video")) return;

    class TiktokVideo extends HTMLElement {
        private videoId = "";
        private activated = false;

        static get observedAttributes() {
            return ["thumbnailurl", "videoid"];
        }

        attributeChangedCallback(name: string, _old: string, newVal: string) {
            if (name === "videoid") {
                this.videoId = newVal ?? "";
            }
            if (name === "thumbnailurl" && newVal && !this.activated) {
                this.applyThumbnail(newVal);
            }
        }

        applyThumbnail(url: string) {
            this.style.backgroundImage = `url(${url})`;
            this.style.backgroundSize = "cover";
            this.style.backgroundPosition = "center";
            this.style.backgroundRepeat = "no-repeat";
            this.style.transition = "background-size 300ms";
        }

        connectedCallback() {
            const thumbUrl = this.getAttribute("thumbnailurl");
            this.videoId = this.getAttribute("videoid") ?? "";

            if (thumbUrl) this.applyThumbnail(thumbUrl);

            this.addEventListener("click", this.activateVideo.bind(this));
            this.addEventListener("keydown", this.handleKeyPress.bind(this));
        }

        activateVideo() {
            if (this.activated) return;
            this.activated = true;
            this.style.backgroundImage = "unset";
            this.style.backgroundSize = "unset";
            this.querySelector("[data-play-btn]")?.remove();
            this.querySelector("[data-caption]")?.remove();

            const iframe = this.createIframe();
            this.appendChild(iframe);
            iframe.focus();
            this.unMutePlayerByDefault();
        }

        handleKeyPress(e: KeyboardEvent) {
            if (e.code === "Enter" || e.code === "Space") this.activateVideo();
        }

        createIframe() {
            const iframe = document.createElement("iframe");
            iframe.width = "320";
            iframe.height = "570";
            iframe.style.cssText = "width:100%;height:100%;border-radius:inherit;display:block;";
            iframe.title = this.getAttribute("data-title") ?? "";
            iframe.allow =
                "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; transparency";
            iframe.allowFullscreen = true;
            // autoplay=1, loop=1 (no sale la pantalla de "ver más" al terminar)
            // closed_caption=0, music_info=0, description=0 = UI mínima
            // rel=0 — no muestra videos relacionados de otros creadores
            iframe.src = `https://www.tiktok.com/embed/v2/${this.videoId}?autoplay=1&loop=1&music_info=0&description=0&closed_caption=0&rel=0`;
            return iframe;
        }

        unMutePlayerByDefault() {
            const handler = (e: MessageEvent) => {
                if (
                    e.origin === "https://www.tiktok.com" &&
                    e.data?.type === "onPlayerReady"
                ) {
                    this.querySelector("iframe")?.contentWindow?.postMessage(
                        { type: "unMute", "x-tiktok-player": true },
                        "*"
                    );
                    window.removeEventListener("message", handler);
                }
            };
            window.addEventListener("message", handler);
        }
    }

    customElements.define("tiktok-video", TiktokVideo);
}

// ─── Card ────────────────────────────────────────────────────────────────────
function TikTokCard({
    videoId,
    title,
    thumbnailUrl,
}: {
    videoId: string;
    title: string;
    thumbnailUrl: string;
}) {
    return (
        <tiktok-video
            videoid={videoId}
            thumbnailurl={thumbnailUrl}
            data-title={title}
            role="button"
            tabIndex={0}
            aria-label={`Reproducir: ${title}`}
            className={[
                "snap-center shrink-0 cursor-pointer relative block",
                "rounded-2xl overflow-hidden",
                "w-64 h-[450px] sm:w-72 sm:h-[510px] md:w-80 md:h-[570px]",
                "bg-black",
                "shadow-2xl",
            ].join(" ")}
        >
            {/* Botón play centrado — lo elimina el Custom Element al hacer clic */}
            <div
                data-play-btn=""
                className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
            >
                <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl">
                    <svg className="w-7 h-7 fill-[#2F4F3E] ml-1" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                </div>
            </div>

            {/* Caption */}
            {thumbnailUrl && (
                <div
                    data-caption=""
                    className="absolute bottom-0 left-0 right-0 p-4 pt-12 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none z-10"
                >
                    <p className="font-jakarta text-white text-sm font-semibold leading-tight">
                        {title}
                    </p>
                </div>
            )}
        </tiktok-video>
    );
}

// ─── Sección principal ───────────────────────────────────────────────────────
interface VideoItem {
    id: string;
    username: string;
    title: string;
    thumbnail?: string;
}

export default function SocialMedia() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [videos, setVideos] = useState<VideoItem[]>(TIKTOK_VIDEOS);
    const [canLeft, setCanLeft] = useState(false);
    const [canRight, setCanRight] = useState(true);

    // Registrar Custom Element
    useEffect(() => { registerTikTokVideoElement(); }, []);

    // Fetch thumbnails vía oEmbed
    useEffect(() => {
        TIKTOK_VIDEOS.forEach(async (v) => {
            try {
                const res = await fetch(
                    `https://www.tiktok.com/oembed?url=https://www.tiktok.com/${v.username}/video/${v.id}`
                );
                if (!res.ok) return;
                const data = await res.json();
                if (data.thumbnail_url) {
                    setVideos((prev) =>
                        prev.map((item) =>
                            item.id === v.id ? { ...item, thumbnail: data.thumbnail_url } : item
                        )
                    );
                }
            } catch { /* sin thumbnail */ }
        });
    }, []);

    // Scroll carrusel
    const CARD_W = 320 + 32;
    const scroll = (dir: "left" | "right") =>
        trackRef.current?.scrollBy({ left: dir === "right" ? CARD_W : -CARD_W, behavior: "smooth" });

    const updateArrows = useCallback(() => {
        const t = trackRef.current;
        if (!t) return;
        setCanLeft(t.scrollLeft > 8);
        setCanRight(t.scrollLeft < t.scrollWidth - t.clientWidth - 8);
    }, []);

    useEffect(() => {
        const t = trackRef.current;
        if (!t) return;
        t.addEventListener("scroll", updateArrows, { passive: true });
        updateArrows();
        return () => t.removeEventListener("scroll", updateArrows);
    }, [updateArrows]);

    return (
        <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-5 sm:px-6 md:px-12">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
                    <div>
                        <span className="font-outfit text-xs font-semibold tracking-[0.25em] uppercase text-[#EB820F] mb-3 block">
                            Nuestras Redes
                        </span>
                        <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight">
                            Síguenos en <span className="italic text-[#EB820F]">TikTok</span>
                        </h2>
                        <p className="font-jakarta text-base text-[#1A1A1A]/60 mt-3 max-w-md">
                            Cada semana compartimos tips de inversión, recorridos por nuestros
                            terrenos y mucho más. ¡Únete a la comunidad!
                        </p>
                    </div>

                    {/* Desktop: link + flechas */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href="https://www.tiktok.com/@summer_inversiones"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#2F4F3E] text-[#1A1A1A] font-outfit font-semibold text-sm hover:bg-[#2F4F3E] hover:text-white transition-all duration-300"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                            </svg>
                            Ver más videos
                        </a>
                        <button
                            onClick={() => scroll("left")} disabled={!canLeft} aria-label="Anterior"
                            className="w-10 h-10 rounded-full bg-[#E2E2E5] text-[#636365] flex items-center justify-center hover:scale-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll("right")} disabled={!canRight} aria-label="Siguiente"
                            className="w-10 h-10 rounded-full bg-[#E2E2E5] text-[#636365] flex items-center justify-center hover:scale-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Carrusel con fade lateral */}
                <div className="relative">
                    {/* Fade izquierda */}
                    <div className={`pointer-events-none absolute left-0 top-0 h-full w-16 z-10 bg-gradient-to-r from-white to-transparent transition-opacity duration-150 ${canLeft ? "opacity-100" : "opacity-0"}`} />
                    {/* Fade derecha */}
                    <div className={`pointer-events-none absolute right-0 top-0 h-full w-16 z-10 bg-gradient-to-l from-white to-transparent transition-opacity duration-150 ${canRight ? "opacity-100" : "opacity-0"}`} />

                    <div
                        ref={trackRef}
                        className="flex gap-5 sm:gap-8 overflow-x-auto snap-x snap-mandatory pb-2"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {videos.map((v) => (
                            <TikTokCard
                                key={v.id}
                                videoId={v.id}
                                title={v.title}
                                thumbnailUrl={v.thumbnail ?? ""}
                            />
                        ))}
                    </div>
                </div>

                {/* Mobile: flechas + link */}
                <div className="flex md:hidden items-center justify-center gap-4 mt-8">
                    <button onClick={() => scroll("left")} disabled={!canLeft}
                        className="w-10 h-10 rounded-full bg-[#E2E2E5] text-[#636365] flex items-center justify-center disabled:opacity-40"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <a
                        href="https://www.tiktok.com/@summer_inversiones" target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#2F4F3E] text-[#1A1A1A] font-outfit font-semibold text-sm"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                        </svg>
                        Ver más
                    </a>
                    <button onClick={() => scroll("right")} disabled={!canRight}
                        className="w-10 h-10 rounded-full bg-[#E2E2E5] text-[#636365] flex items-center justify-center disabled:opacity-40"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

            </div>
        </section>
    );
}
