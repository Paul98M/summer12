"use client";

import { useState } from "react";
import Map, { Marker, NavigationControl } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { MapPin } from "lucide-react";

type PropertyMapProps = {
    latitude: number;
    longitude: number;
};

export default function PropertyMap({ latitude, longitude }: PropertyMapProps) {
    const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

    const [viewState, setViewState] = useState({
        longitude,
        latitude,
        zoom: 14
    });

    if (!mapboxToken) {
        return (
            <div className="w-full h-full bg-[#FAFAF8] flex flex-col items-center justify-center p-6 border border-[#1A1A1A]/10 rounded-3xl text-center">
                <MapPin className="w-8 h-8 text-[#1A1A1A]/30 mb-3" />
                <p className="font-outfit font-bold text-[#1A1A1A] text-lg">Mapbox Token Required</p>
                <p className="font-jakarta text-[#1A1A1A]/60 text-sm mt-2 max-w-sm">
                    Please add <code className="bg-gray-100 px-1 rounded text-[#EB820F]">NEXT_PUBLIC_MAPBOX_TOKEN</code> to your .env.local file to enable the interactive map.
                </p>
            </div>
        );
    }

    return (
        <Map
            {...viewState}
            onMove={evt => setViewState(evt.viewState)}
            mapStyle="mapbox://styles/mapbox/light-v11"
            mapboxAccessToken={mapboxToken}
            style={{ width: "100%", height: "100%", borderRadius: "1.5rem" }}
        >
            <NavigationControl position="top-right" />
            <Marker longitude={longitude} latitude={latitude} anchor="bottom">
                <div className="bg-[#831843] text-white p-2 rounded-full shadow-lg shadow-[#831843]/30">
                    <MapPin className="w-5 h-5" />
                </div>
            </Marker>
        </Map>
    );
}
