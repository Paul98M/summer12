import Header from "@/components/Header";
import PropertyList from "@/components/PropertyList";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Propiedades | Summer Inversiones",
    description: "Explora nuestra selección curada de terrenos y casas con plusvalía garantizada en Gualaquiza.",
};

export default function PropiedadesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Header />
            <PropertyList />
            <Footer />
        </main>
    );
}
