
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

interface MapProps {
  location: {
    lat: number;
    lng: number;
  };
}

const Map = ({ location }: MapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const marker = useRef<mapboxgl.Marker | null>(null);
  const [token, setToken] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!mapContainer.current || !token) return;

    setLoading(true);
    
    try {
      mapboxgl.accessToken = token;
      
      // Create map with basic initial config for faster loading
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [location.lng, location.lat],
        zoom: 15,
        attributionControl: false,
        renderWorldCopies: false,
        preserveDrawingBuffer: false,
        fadeDuration: 0
      });

      // Add marker for hospital location
      marker.current = new mapboxgl.Marker({
        color: '#10b981',
        scale: 1.2
      })
        .setLngLat([location.lng, location.lat])
        .addTo(map.current);

      // Add popup for the location
      new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false,
        offset: 25
      })
        .setLngLat([location.lng, location.lat])
        .setHTML('<strong>Oracle Healthcare</strong><br>Kenya Highlands Sacco Society Building, Kenyatta Road Opposite KCB Bank, Kericho')
        .addTo(map.current);

      // Add minimal controls
      map.current.addControl(new mapboxgl.NavigationControl({
        showCompass: false,
        showZoom: true,
        visualizePitch: false
      }), 'top-right');

      map.current.on('load', () => {
        setLoading(false);
      });
    } catch (error) {
      console.error('Error initializing map:', error);
      setLoading(false);
    }

    // Cleanup
    return () => {
      map.current?.remove();
      marker.current = null;
    };
  }, [location, token]);

  return (
    <div className="relative w-full h-full">
      {loading && (
        <div className="absolute inset-0 bg-gray-100 z-20 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
        </div>
      )}
      {!token && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center p-4 z-10">
          <div className="max-w-md w-full">
            <label className="block text-sm font-medium mb-2">
              Enter your Mapbox public token to view the map:
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded-md"
              placeholder="pk.eyJ1..."
              onChange={(e) => setToken(e.target.value)}
            />
          </div>
        </div>
      )}
      <div ref={mapContainer} className="absolute inset-0" />
    </div>
  );
};

export default Map;
