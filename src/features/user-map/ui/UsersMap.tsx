import { useRef } from "react";
import L from "leaflet";

import MapComponent from "./MapComponent";
import MapInput from "./MapInput";
import MapLoading from "./MapLoading";

import { useUsers } from "../model/useUsers";
import { useInterestQuery } from "../model/useInterestQuery";
import { useMarkerCluster } from "../lib/leaflet/useMarkerCluster";
import { useClusterMarkers } from "../lib/leaflet/useClusterMarkers";

export default function UsersMap() {
  const mapRef = useRef<L.Map | null>(null);

  const { users, loading } = useUsers();
  const { query, setQuery, visibleUsers } = useInterestQuery(users);

  const { ensureCluster } = useMarkerCluster(mapRef);
  useClusterMarkers(mapRef, ensureCluster, visibleUsers);

  return (
    <div style={{ display: "grid", gap: 12, width: "100%" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <MapInput query={query} setQuery={setQuery} />
        <MapLoading loading={loading} visibleUsers={visibleUsers} users={users} />
      </div>

      <div style={{ height: "80vh", width: "100%", borderRadius: 16, overflow: "hidden" }}>
        <MapComponent mapRef={mapRef} ensureCluster={ensureCluster} />
      </div>
    </div>
  );
}
