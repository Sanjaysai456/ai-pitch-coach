export function HotspotButton({ hotspot, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'absolute',
        top: hotspot.position.top,
        left: hotspot.position.left,
        transform: 'translate(-50%, -50%)'
      }}
      className="w-8 h-8 rounded-full bg-[#0EA5A4] hover:bg-[#0EA5A4]/80 shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center"
      aria-label={`Open ${hotspot.name}`}
    >
      <span className="text-white text-sm">⚡</span>
    </button>
  );
}
