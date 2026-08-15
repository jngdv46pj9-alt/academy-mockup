export default function JiuJitsuIcon({ width = 100, height = 100, color = '#FF6B00' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Голова */}
      <circle cx="50" cy="20" r="12" fill={color} opacity="0.8" />
      
      {/* Туловище */}
      <rect x="45" y="35" width="10" height="20" fill={color} opacity="0.7" rx="2" />
      
      {/* Левое плечо и рука */}
      <line x1="45" y1="38" x2="25" y2="32" stroke={color} strokeWidth="3" opacity="0.7" strokeLinecap="round" />
      <circle cx="22" cy="30" r="4" fill={color} opacity="0.7" />
      
      {/* Правое плечо и рука */}
      <line x1="55" y1="38" x2="75" y2="32" stroke={color} strokeWidth="3" opacity="0.7" strokeLinecap="round" />
      <circle cx="78" cy="30" r="4" fill={color} opacity="0.7" />
      
      {/* Левая нога */}
      <line x1="47" y1="55" x2="35" y2="80" stroke={color} strokeWidth="3" opacity="0.7" strokeLinecap="round" />
      <circle cx="33" cy="82" r="4" fill={color} opacity="0.7" />
      
      {/* Правая нога */}
      <line x1="53" y1="55" x2="65" y2="80" stroke={color} strokeWidth="3" opacity="0.7" strokeLinecap="round" />
      <circle cx="67" cy="82" r="4" fill={color} opacity="0.7" />
      
      {/* Пояс */}
      <line x1="40" y1="55" x2="60" y2="55" stroke={color} strokeWidth="2" opacity="0.5" strokeDasharray="2,2" />
    </svg>
  );
}
