export default function GymnasticsIcon({ width = 100, height = 100, color = '#FF6B00' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Голова */}
      <circle cx="50" cy="18" r="8" fill={color} opacity="0.8" />
      
      {/* Туловище */}
      <path
        d="M 50 26 Q 45 35 40 42 Q 45 40 50 40 Q 55 40 60 42 Q 55 35 50 26"
        fill={color}
        opacity="0.7"
      />
      
      {/* Левая рука вверх */}
      <line x1="45" y1="28" x2="25" y2="15" stroke={color} strokeWidth="2.5" opacity="0.8" strokeLinecap="round" />
      <circle cx="23" cy="13" r="3" fill={color} opacity="0.8" />
      
      {/* Правая рука вверх */}
      <line x1="55" y1="28" x2="75" y2="15" stroke={color} strokeWidth="2.5" opacity="0.8" strokeLinecap="round" />
      <circle cx="77" cy="13" r="3" fill={color} opacity="0.8" />
      
      {/* Левая нога в сторону */}
      <path
        d="M 47 42 Q 35 50 28 58"
        stroke={color}
        strokeWidth="2.5"
        opacity="0.7"
        strokeLinecap="round"
      />
      <circle cx="26" cy="60" r="3" fill={color} opacity="0.7" />
      
      {/* Правая нога согнута */}
      <path
        d="M 53 42 Q 60 48 65 60"
        stroke={color}
        strokeWidth="2.5"
        opacity="0.7"
        strokeLinecap="round"
      />
      <circle cx="67" cy="62" r="3" fill={color} opacity="0.7" />
      
      {/* Декоративные линии гибкости */}
      <path
        d="M 50 50 Q 60 65 50 78"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.4"
        strokeDasharray="3,3"
        strokeLinecap="round"
      />
      
      {/* Звёзда фигуры */}
      <circle cx="50" cy="50" r="25" stroke={color} strokeWidth="1" opacity="0.2" strokeDasharray="2,4" />
    </svg>
  );
}
