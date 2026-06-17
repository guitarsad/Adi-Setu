export function PlaceholderCrest({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#F4F6FB" stroke="#13448F" strokeWidth="2" />
      <circle cx="32" cy="32" r="14" fill="none" stroke="#000080" strokeWidth="1.5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI * 2) / 12;
        const x1 = 32 + Math.cos(a) * 4;
        const y1 = 32 + Math.sin(a) * 4;
        const x2 = 32 + Math.cos(a) * 13;
        const y2 = 32 + Math.sin(a) * 13;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#000080" strokeWidth="1.2" />;
      })}
      <circle cx="32" cy="32" r="3" fill="#000080" />
      <text x="32" y="55" textAnchor="middle" fontSize="6" fill="#13448F" fontWeight="700">BHARAT</text>
    </svg>
  );
}
