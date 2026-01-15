export type MarkerClusterGroup = L.LayerGroup & {
  clearLayers(): void;
  addLayer(layer: L.Layer): void;
};