import MapReady from "./MapReady";
import { MapContainer, TileLayer } from "react-leaflet";

interface MapComponentProps {
    mapRef: React.RefObject<L.Map | null>;
    ensureCluster: () => void;
}

export default function MapComponent({mapRef, ensureCluster} : MapComponentProps) {
    return (
        <MapContainer
                  center={[50, 29]}
                  zoom={6}
                  maxZoom={19}
                  style={{ height: "100%", width: "100%" }}
                >
                  <MapReady
                    onReady={(map) => {
                      mapRef.current = map;
                      ensureCluster();
                    }}
                  />
        
                  <TileLayer
                    attribution="&copy; OpenStreetMap contributors"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    maxZoom={19}
                  />
                </MapContainer>
    )
}