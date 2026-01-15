import { useCallback, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet.markercluster";
import type { MarkerClusterGroup } from "../../types/marketcluster";

export function useMarkerCluster(mapRef: React.RefObject<L.Map | null>) {
  const clusterRef = useRef<MarkerClusterGroup | null>(null);

  const ensureCluster = useCallback(() => {
    const map = mapRef.current;
    if (!map) return null;

    if (!clusterRef.current) {
      const cluster = L.markerClusterGroup({
        showCoverageOnHover: false,
        spiderfyOnMaxZoom: true,
        disableClusteringAtZoom: 15,
      });

      clusterRef.current = cluster;
      map.addLayer(cluster);
    }

    return clusterRef.current;
  }, [mapRef]);

  useEffect(() => {
    return () => {
      const map = mapRef.current;
      const cluster = clusterRef.current;
      if (map && cluster) map.removeLayer(cluster);
      clusterRef.current = null;
    };
  }, [mapRef]);

  return { clusterRef, ensureCluster };
}
