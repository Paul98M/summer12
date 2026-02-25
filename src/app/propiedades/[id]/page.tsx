import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MoveLeft, MapPin, Bed, Bath, Maximize2, Share, Bookmark, Check, Dog, Car, Trees, Wind, Map, GraduationCap, ShoppingBag, Hospital } from "lucide-react";

import { getPropertyById } from "@/data/properties";

type Props = {
    params: Promise<{ id: string }>
};

export default async function PropertyDetailsPage({ params }: Props) {
    const { id } = await params;

    // Fetch the property by ID, falling back to ID "1" if not found for demonstration
    const property = getPropertyById(id) || getPropertyById("1");

    if (!property) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white selection:bg-[#EB820F]/20 selection:text-[#1A1A1A]">
            {/* Global Header */}
            <Header />

            <div className="pt-24 sm:pt-32 pb-16">
                <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-7xl">

                    {/* ── 1. BREADCRUMBS ── */}
                    <nav className="flex items-center gap-4 text-sm font-jakarta text-[#1A1A1A]/50 mb-6">
                        <Link href="/propiedades" className="flex items-center gap-1.5 hover:text-[#1A1A1A] transition-colors">
                            <MoveLeft className="w-4 h-4" />
                            Back to search
                        </Link>
                        <div className="flex items-center gap-2">
                            <Link href="/">Home</Link>
                            <span>›</span>
                            <Link href="/propiedades">Rent</Link>
                            <span>›</span>
                            <span className="text-[#1A1A1A] font-semibold">{property.title.substring(0, 20)}...</span>
                        </div>
                    </nav>

                    {/* ── 2. GALLERY GRID (1 + 4) ── */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-10 md:mb-12 rounded-[2rem] overflow-hidden">
                        {/* Main Image (Left, 50%) */}
                        <div className="relative aspect-video md:aspect-[4/3] w-full">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={property.images[0]}
                                alt="Main view"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* 4 Small Images (Right, 50% split in 2x2 grid) */}
                        <div className="grid grid-cols-2 gap-3 md:gap-4 h-full">
                            {property.images.slice(1, 4).map((img, i) => (
                                <div key={i} className="relative aspect-video md:aspect-auto w-full h-full">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={img}
                                        alt={`Gallery view ${i + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ))}
                            <div className="relative aspect-video md:aspect-auto w-full h-full group cursor-pointer">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={property.images[4]}
                                    alt="Gallery view 4"
                                    className="w-full h-full object-cover brightness-75 group-hover:brightness-90 transition-all"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="bg-white px-4 py-2 rounded-full font-jakarta font-semibold text-[#1A1A1A] text-sm flex items-center gap-2 shadow-sm">
                                        <Maximize2 className="w-4 h-4" />
                                        See all 27 photos
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── 3. MAIN CONTENT & SIDEBAR ── */}
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

                        {/* LEFT COLUMN: Property Details */}
                        <div className="lg:w-[65%]">

                            {/* Title & Actions */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                                <div>
                                    <h1 className="font-outfit text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-tight mb-3">
                                        {property.title}
                                    </h1>
                                    <div className="flex items-center gap-2 font-jakarta text-[#1A1A1A]/60">
                                        <MapPin className="w-4 h-4" />
                                        {property.location}
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 shrink-0">
                                    <button className="flex items-center gap-2 font-jakarta text-sm font-medium hover:text-[#EB820F] transition-colors">
                                        <Share className="w-4 h-4" /> Share
                                    </button>
                                    <button className="flex items-center gap-2 font-jakarta text-sm font-medium hover:text-[#EB820F] transition-colors">
                                        <Bookmark className="w-4 h-4" /> Save
                                    </button>
                                </div>
                            </div>

                            {/* Price & Specs */}
                            <div className="flex flex-wrap items-end justify-between gap-8 mb-12 pb-8 border-b border-[#1A1A1A]/10">
                                <div>
                                    <span className="font-outfit text-4xl md:text-5xl font-bold text-[#1A1A1A]">
                                        {property.price}
                                    </span>
                                    <span className="font-jakarta text-[#1A1A1A]/50 text-base md:text-lg ml-1">
                                        {property.priceSuffix}
                                    </span>
                                </div>
                                <div className="flex items-center gap-8 md:gap-12">
                                    <div className="flex flex-col items-center">
                                        <Bed className="w-6 h-6 text-[#1A1A1A]/70 mb-2" />
                                        <span className="font-outfit font-semibold text-lg">{property.beds}</span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <Bath className="w-6 h-6 text-[#1A1A1A]/70 mb-2" />
                                        <span className="font-outfit font-semibold text-lg">{property.baths}</span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <Maximize2 className="w-6 h-6 text-[#1A1A1A]/70 mb-2" />
                                        <span className="font-outfit font-semibold text-lg">{property.area}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="mb-12">
                                <h2 className="font-outfit text-2xl font-bold text-[#1A1A1A] mb-4">Description</h2>
                                <p className="font-jakarta text-[#1A1A1A]/70 leading-relaxed text-base md:text-lg">
                                    {property.description}
                                </p>
                                <button className="font-jakarta font-bold text-sm text-[#8c1c3f] flex items-center gap-1 mt-4 hover:underline">
                                    <span className="text-xl leading-none">+</span> Read more
                                </button>
                            </div>

                            {/* Amenities Grid */}
                            <div className="mb-16">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {property.amenities.map((amenity, i) => (
                                        <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#F8F9FA] px-5 py-4 rounded-xl">
                                            <div className="flex items-center gap-3 text-[#1A1A1A]/70 font-jakarta text-sm">
                                                <amenity.icon className="w-5 h-5" />
                                                {amenity.label}
                                            </div>
                                            <span className="font-jakarta font-bold text-sm text-[#1A1A1A] mt-1 sm:mt-0">
                                                {amenity.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Local Information (Map) */}
                            <div>
                                <h2 className="font-outfit text-2xl font-bold text-[#1A1A1A] mb-6">Local information</h2>

                                <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                                    <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1A1A] text-white font-jakarta text-sm font-medium whitespace-nowrap shadow-md shadow-[#1A1A1A]/20">
                                        <Map className="w-4 h-4" /> Map
                                    </button>
                                    <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#F8F9FA] transition-colors font-jakarta text-sm font-medium whitespace-nowrap">
                                        <GraduationCap className="w-4 h-4" /> Schools
                                    </button>
                                    <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#F8F9FA] transition-colors font-jakarta text-sm font-medium whitespace-nowrap">
                                        <ShoppingBag className="w-4 h-4" /> Shop & eat
                                    </button>
                                    <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#F8F9FA] transition-colors font-jakarta text-sm font-medium whitespace-nowrap">
                                        <Hospital className="w-4 h-4" /> Hospital
                                    </button>
                                </div>

                                {/* Mapbox Embedded via Iframe (Generic Mapbox GL static or interactive style) */}
                                <div className="w-full h-[400px] rounded-3xl overflow-hidden bg-gray-100 relative">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        frameBorder="0"
                                        scrolling="no"
                                        marginHeight={0}
                                        marginWidth={0}
                                        src="https://www.openstreetmap.org/export/embed.html?bbox=-74.02071952819826%2C40.69766627609277%2C-73.99265289306642%2C40.71008061408759&amp;layer=mapnik&amp;marker=40.70387342735759%2C-74.00668621063232"
                                        style={{ border: 0, filter: "grayscale(20%) contrast(105%)" }}
                                    />
                                    <div className="absolute inset-0 pointer-events-none shadow-inner rounded-3xl" />
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: Contact Form (Sticky) */}
                        <div className="lg:w-[35%] relative">
                            <div className="sticky top-32 bg-[#FAFAF8] p-8 rounded-3xl border border-[#1A1A1A]/5 shadow-sm">

                                <div className="flex items-center gap-4 mb-8">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={property.agent.avatar}
                                        alt={property.agent.name}
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <div>
                                        <h3 className="font-outfit font-bold text-lg text-[#1A1A1A]">{property.agent.name}</h3>
                                        <p className="font-jakarta text-[#1A1A1A]/60 text-sm">{property.agent.phone}</p>
                                    </div>
                                </div>

                                <form className="flex flex-col gap-4">
                                    <div>
                                        <label className="font-outfit font-semibold text-[#1A1A1A] mb-3 block">Contact This Agent</label>
                                        <input
                                            type="text"
                                            placeholder="Name"
                                            className="w-full bg-white border-none py-3.5 px-5 rounded-xl font-jakarta text-sm focus:ring-2 focus:ring-[#EB820F]/50 outline-none transition-all shadow-sm"
                                        />
                                    </div>
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="w-full bg-white border-none py-3.5 px-5 rounded-xl font-jakarta text-sm focus:ring-2 focus:ring-[#EB820F]/50 outline-none transition-all shadow-sm"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone"
                                        className="w-full bg-white border-none py-3.5 px-5 rounded-xl font-jakarta text-sm focus:ring-2 focus:ring-[#EB820F]/50 outline-none transition-all shadow-sm"
                                    />
                                    <textarea
                                        placeholder="I am interested in this property..."
                                        rows={4}
                                        className="w-full bg-white border-none py-3.5 px-5 rounded-xl font-jakarta text-sm focus:ring-2 focus:ring-[#EB820F]/50 outline-none transition-all shadow-sm resize-none"
                                    ></textarea>

                                    <div className="flex items-start gap-3 mt-2 mb-4">
                                        <input type="checkbox" id="terms" className="mt-1 w-4 h-4 rounded border-gray-300 text-[#8c1c3f] focus:ring-[#8c1c3f]" />
                                        <label htmlFor="terms" className="font-jakarta text-xs text-[#1A1A1A]/60 leading-relaxed">
                                            I agree to be contacted by Summer and other agents via text message, phone, or email.
                                        </label>
                                    </div>

                                    {/* Using a maroon/burgundy color as seen in the user's screenshot for the button */}
                                    <button
                                        type="button"
                                        className="w-full bg-[#831843] hover:bg-[#631232] text-white py-4 rounded-full font-jakarta font-bold text-sm transition-colors shadow-lg shadow-[#831843]/20"
                                    >
                                        Check availability
                                    </button>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
