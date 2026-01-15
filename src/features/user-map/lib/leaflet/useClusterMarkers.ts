import { useEffect } from "react";
import L from "leaflet";
import type { User } from "../../types/user";
import { escapeHtml } from "../escapeHtml";
import type { MarkerClusterGroup } from "../../types/marketcluster";

export function useClusterMarkers(
  mapRef: React.RefObject<L.Map | null>,
  ensureCluster: () => MarkerClusterGroup | null,
  visibleUsers: User[],
) {
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const cluster = ensureCluster();
    if (!cluster) return;

    cluster.clearLayers();

    for (const u of visibleUsers) {
      if (!Number.isFinite(u.lat) || !Number.isFinite(u.lng)) continue;

      const marker = L.marker([u.lat, u.lng], { opacity: 1 });
      marker.bindPopup(`
        <div style="min-width:180px">
          <div style="font-weight:700">${escapeHtml(u.name)}</div>
          <div style="opacity:.8">${escapeHtml(u.interest ?? "")}</div>
        </div>
      `);

      cluster.addLayer(marker);
    }
  }, [mapRef, ensureCluster, visibleUsers]);
}
