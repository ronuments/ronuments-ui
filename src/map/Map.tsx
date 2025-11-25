import { useRef, useEffect, useState } from "react";
import L from "leaflet";
import { MaptilerLayer } from "@maptiler/leaflet-maptilersdk";
import { mapApiKey } from "../utils/variables";
import "leaflet/dist/leaflet.css";
import "./map.css";

const Map = () => {
  const mapContainer = useRef<any>(null);
  const map = useRef<any>(null);
  const center = { lng: 25, lat: 46 };
  const [zoom] = useState(6);

  useEffect(() => {
    if (map.current) return;

    map.current = new L.Map(mapContainer.current, {
      center: L.latLng(center.lat, center.lng),
      zoom: zoom,
    });

    const mtLayer = new MaptilerLayer({
      apiKey: `${mapApiKey}`,
    }).addTo(map.current);

    // const bucharestMarker = L.marker([44.40383, 26.09975]).addTo(map.current);
    // bucharestMarker.bindPopup("<b>Bucharest</b>").openPopup();
  }, [center.lng, center.lat, zoom]);

  return (
    <div className="map-wrap">
      <div ref={mapContainer} className="map" />
    </div>
  );
};

export default Map;
