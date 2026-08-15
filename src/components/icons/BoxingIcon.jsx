export default function BoxingIcon({ width = 100, height = 100, color = '#FF6B00' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Левая перчатка */}
      <g>
        {/* Главная часть перчатки */}
        <circle cx="25" cy="50" r="18" fill={color} opacity="0.8" />
        
        {/* Палец */}
        <rect x="15" y="28" width="8" height="16" fill={color} opacity="0.7" rx="4" />
        
        {/* Манжета */}
        <rect x="12" y="65" width="26" height="12" fill={color} opacity="0.5" rx="3" />
        
        {/* Линии деталей перчатки */}
        <line x1="20" y1="45" x2="30" y2="40" stroke="#0a0a0a" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
        <line x1="25" y1="55" x2="25" y2="68" stroke="#0a0a0a" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      </g>
      
      {/* Правая перчатка */}
      <g>
        {/* Главная часть перчатки */}
        <circle cx="75" cy="50" r="18" fill={color} opacity="0.8" />
        
        {/* Палец */}
        <rect x="77" y="28" width="8" height="16" fill={color} opacity="0.7" rx="4" />
        
        {/* Манжета */}
        <rect x="62" y="65" width="26" height="12" fill={color} opacity="0.5" rx="3" />
        
        {/* Линии деталей перчатки */}
        <line x1="70" y1="45" x2="80" y2="40" stroke="#0a0a0a" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
        <line x1="75" y1="55" x2="75" y2="68" stroke="#0a0a0a" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      </g>
      
      {/* Соединительная линия (руки) */}
      <line x1="43" y1="50" x2="57" y2="50" stroke={color} strokeWidth="6" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}
