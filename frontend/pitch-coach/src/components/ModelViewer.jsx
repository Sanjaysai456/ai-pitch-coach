import React, { useRef, useEffect } from 'react';
import '@google/model-viewer';

export default function ModelViewer({ src, hotspots = [], onHotspotClick }) {
  const mvRef = useRef();

  useEffect(() => {
    const el = mvRef.current;
    function handleCamera(e) { /* optional */ }
    el?.addEventListener('camera-change', handleCamera);
    return ()=> el?.removeEventListener('camera-change', handleCamera);
  }, []);

  return (
    <model-viewer
      ref={mvRef}
      src={src}
      alt="Product 3D"
      camera-controls
      environment-image="neutral"
      ar
      style={{ width: '100%', height: '600px' }}
    >
      {hotspots.map(h => (
        <button
          key={h.id}
          slot={`hotspot-${h.id}`}
          data-position={`${h.position3D.x} ${h.position3D.y} ${h.position3D.z}`}
          onClick={() => onHotspotClick(h.id)}
          className="bg-white rounded-full p-2 shadow-md"
        >
          <span className="sr-only">{h.name}</span>
          {/* icon */}
        </button>
      ))}
    </model-viewer>
  );
}