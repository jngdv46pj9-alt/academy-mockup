export default function TargetIcon({ width = 100, height = 100, color = '#FF6B00' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Внешний круг */}
      <circle cx="50" cy="50" r="48" stroke={color} strokeWidth="2" opacity="0.8" />
      
      {/* Средний круг */}
      <circle cx="50" cy="50" r="32" stroke={color} strokeWidth="2" opacity="0.6" />
      
      {/* Внутренний круг */}
      <circle cx="50" cy="50" r="16" stroke={color} strokeWidth="2" opacity="0.4" />
      
      {/* Центральная точка */}
      <circle cx="50" cy="50" r="6" fill={color} />
      
      {/* Кресты */}
      <line x1="50" y1="8" x2="50" y2="20" stroke={color} strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      <line x1="50" y1="80" x2="50" y2="92" stroke={color} strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      <line x1="8" y1="50" x2="20" y2="50" stroke={color} strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      <line x1="80" y1="50" x2="92" y2="50" stroke={color} strokeWidth="2" opacity="0.7" strokeLinecap="round" />
    </svg>
  );
}
