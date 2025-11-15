import { useState } from 'react';
import { HotspotButton } from './HotspotButton';
import { HotspotModal } from './HotspotModal';

export default function ProductViewer({ product }) {
  const [selectedHotspot, setSelectedHotspot] = useState(null);

  const handleCloseModal = () => {
    setSelectedHotspot(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          {product.name}
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Click on the hotspots below to record your pitch for each feature
        </p>

        <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
          <img 
            src={product.previewImage || product.imageUrl} 
            alt={product.name}
            className="w-full h-auto object-cover"
          />
          {product.hotspots.map((hotspot) => (
            <button
              key={hotspot.id}
              onClick={() => setSelectedHotspot(hotspot)}
              className="absolute w-10 h-10 bg-red-500 rounded-full opacity-70 hover:opacity-100 transition-opacity transform -translate-x-1/2 -translate-y-1/2 border-2 border-white shadow-lg hover:scale-110 cursor-pointer"
              style={{
                top: hotspot.position.top,
                left: hotspot.position.left,
              }}
              title={hotspot.name}
            >
              <span className="absolute inset-0 flex items-center justify-center text-white text-sm font-bold">⚡</span>
            </button>
          ))}
        </div>

        {/* Mobile hotspot list */}
        <div className="md:hidden mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Select a Feature</h3>
          <div className="grid grid-cols-1 gap-2">
            {product.hotspots.map((hotspot) => (
              <button
                key={hotspot.id}
                onClick={() => setSelectedHotspot(hotspot)}
                className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-8 h-8 bg-[#0EA5A4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm">⚡</span>
                </div>
                <div>
                  <div className="font-medium text-gray-800">{hotspot.name}</div>
                  <div className="text-sm text-gray-600">Click to record your pitch</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
          <p className="font-semibold mb-2">📝 How to use:</p>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>Click on any hotspot to open the recording modal</li>
            <li>Review the ideal talking points</li>
            <li>Record your pitch for that feature</li>
            <li>Get AI-powered feedback and scores</li>
            <li>Practice with the Investor Mode for tough questions</li>
          </ul>
        </div>
      </div>

      {selectedHotspot && (
        <HotspotModal
          hotspot={selectedHotspot}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
