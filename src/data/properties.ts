import { Dog, Wind, Car, Check, Trees, Bookmark } from "lucide-react";

export type PropertyData = {
    id: string;
    title: string;
    category: string;
    type: string;
    location: string;
    price: string;
    priceSuffix?: string;
    area: string;
    beds: number;
    baths: number;
    features: string;
    // Primary thumbnail for cards
    image: string;
    // Full gallery for the property details page
    images: string[];
    badge: string | null;
    description: string;
    agent: {
        name: string;
        phone: string;
        avatar: string;
    };
    coordinates: {
        lat: number;
        lng: number;
    };
    amenities: {
        icon: any; // Lucide icon
        label: string;
        value: string;
    }[];
};

const DEFAULT_IMAGES_FALLBACK = [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
];

const DEFAULT_AGENT = {
    name: "Esther",
    phone: "+1 (64) 698-0575",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
};

const DEFAULT_AMENITIES = [
    { icon: Dog, label: "Pets", value: "Dogs & Cats" },
    { icon: Wind, label: "A/C", value: "Heating & Cooling" },
    { icon: Car, label: "Parking", value: "Parking" },
    { icon: Check, label: "Utilities included", value: "Contact" },
    { icon: Trees, label: "Outdoor", value: "Patio" },
    { icon: Bookmark, label: "Listed", value: "17 days" }
];

export const ALL_PROPERTIES: PropertyData[] = [
    {
        id: "1",
        title: "Terreno Sector Las Orquídeas",
        category: "Terrenos",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$32,000",
        priceSuffix: "",
        area: "200 m²",
        beds: 0,
        baths: 0,
        features: "Servicios básicos • Zona residencial",
        image: "/terreno200m.png",
        images: ["/terreno200m.png", ...DEFAULT_IMAGES_FALLBACK],
        badge: "Oportunidad",
        description: "Excelente terreno ubicado en el sector Las Orquídeas, ideal para la construcción de una vivienda familiar. Cuenta con acceso a todos los servicios básicos y se encuentra en una zona de alta plusvalía y desarrollo.",
        agent: DEFAULT_AGENT,
        coordinates: { lat: -3.4020, lng: -78.5810 },
        amenities: [
            { icon: Check, label: "Servicios", value: "Agua, Luz, Alcantarillado" },
            { icon: Car, label: "Acceso", value: "Vía asfaltada" },
            { icon: Trees, label: "Topografía", value: "Plana" }
        ]
    },
    {
        id: "2",
        title: "Casa Barrio Arturo Ávila",
        category: "Casas",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$47,000",
        priceSuffix: "",
        area: "200 m²",
        beds: 3,
        baths: 2,
        features: "Documentación en regla • Lista para habitar",
        image: "/terreno1-2.jpg",
        images: ["/terreno1-2.jpg", ...DEFAULT_IMAGES_FALLBACK],
        badge: null,
        description: "Acogedora casa familiar en el tradicional Barrio Arturo Ávila. Perfecta para quienes buscan invertir en una propiedad con documentación al día, lista para ser habitada inmediatamente. Entorno seguro y con fácil acceso.",
        agent: DEFAULT_AGENT,
        coordinates: { lat: -3.4005, lng: -78.5780 },
        amenities: DEFAULT_AMENITIES
    },
    {
        id: "3",
        title: "Terreno Sector Sevilla",
        category: "Terrenos",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$79,000",
        priceSuffix: "",
        area: "2,210 m²",
        beds: 0,
        baths: 0,
        features: "Cerca del aeropuerto • Uso mixto",
        image: "/terreno21000.jpg",
        images: ["/terreno21000.jpg", ...DEFAULT_IMAGES_FALLBACK],
        badge: "Exclusivo",
        description: "Magnífico lote de más de 2000m² en el sector Sevilla, estratégicamente ubicado cerca del aeropuerto. Cuenta con uso de suelo mixto, siendo una oportunidad invaluable tanto para desarrollo residencial de amplio metraje como para proyectos comerciales o bodegas.",
        agent: DEFAULT_AGENT,
        coordinates: { lat: -3.3980, lng: -78.5850 },
        amenities: [
            { icon: Check, label: "Uso de suelo", value: "Mixto" },
            { icon: Trees, label: "Topografía", value: "Irregular" },
            { icon: Car, label: "Vías", value: "Cercano a principal" }
        ]
    },
    {
        id: "4",
        title: "Terreno Sector Sevilla – 849 m²",
        category: "Terrenos",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$60,000",
        priceSuffix: "",
        area: "849 m²",
        beds: 0,
        baths: 0,
        features: "Entorno natural • Zona tranquila",
        image: "/terrenochocos.png",
        images: ["/terrenochocos.png", ...DEFAULT_IMAGES_FALLBACK],
        badge: null,
        description: "Terreno de 849 m² situado en el codiciado sector Sevilla. Ideal para quienes buscan un entorno natural sin alejarse de las facilidades urbanas. Excelente opción para la construcción de una quinta, combinando la tranquilidad del campo con las comodidades modernas.",
        agent: DEFAULT_AGENT,
        coordinates: { lat: -3.3995, lng: -78.5830 },
        amenities: [
            { icon: Trees, label: "Entorno", value: "Naturaleza" },
            { icon: Check, label: "Documentación", value: "Al día" }
        ]
    },
    {
        id: "5",
        title: "Casa Centro Histórico",
        category: "Casas",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$85,000",
        priceSuffix: "",
        area: "320 m²",
        beds: 3,
        baths: 2,
        features: "3 habitaciones • 2 baños • Garaje",
        image: "/terreno1-2.jpg",
        images: ["/terreno1-2.jpg", ...DEFAULT_IMAGES_FALLBACK],
        badge: "Destacado",
        description: "Amplia casa esquinera ubicada estratégicamente en el centro. Dispone de tres habitaciones espaciosas, dos baños completos independientes y un garaje cubierto que puede acomodar hasta dos vehículos. La ubicación central proporciona acceso peatonal a parques, tiendas, iglesias y al núcleo comercial de la ciudad.",
        agent: DEFAULT_AGENT,
        coordinates: { lat: -3.4035, lng: -78.5815 },
        amenities: [
            { icon: Car, label: "Garaje", value: "2 vehículos" },
            { icon: Wind, label: "Clima", value: "Buena ventilación" },
            { icon: Dog, label: "Mascotas", value: "Patio trasero amplio" }
        ]
    },
    {
        id: "6",
        title: "Terreno Vía al Aeropuerto",
        category: "Terrenos",
        type: "En Venta",
        location: "Gualaquiza, Morona Santiago",
        price: "$45,000",
        priceSuffix: "",
        area: "500 m²",
        beds: 0,
        baths: 0,
        features: "Acceso directo • Terreno plano",
        image: "/terreno200m.png",
        images: ["/terreno200m.png", ...DEFAULT_IMAGES_FALLBACK],
        badge: null,
        description: "Aproveche esta excelente oportunidad de inversión. Lote completamente plano ubicado a un costado de la vía principal al aeropuerto. Por su geometría y ubicación, minimiza costos de movimiento de tierras y se presta ideal para proyectos logísticos, bodegaje o locales a nivel de calle.",
        agent: DEFAULT_AGENT,
        coordinates: { lat: -3.3970, lng: -78.5870 },
        amenities: [
            { icon: Car, label: "Acceso", value: "Directo a vía pública" },
            { icon: Trees, label: "Superficie", value: "100% plana" }
        ]
    }
];

export function getPropertyById(id: string): PropertyData | undefined {
    return ALL_PROPERTIES.find(p => p.id === id);
}
