import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

export default function MapReady({ onReady }: { onReady: (map: L.Map) => void }) {
  const map = useMap();
  const called = useRef(false);

  useEffect(() => {
    if (called.current) return;
    called.current = true;
    onReady(map);
  }, [map, onReady]);

  return null;
}
