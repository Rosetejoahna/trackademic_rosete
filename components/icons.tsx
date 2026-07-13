import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

const NAVY = '#1B2A4A';
const TEAL = '#4DB6AC';

interface IconProps {
  size?: number;
  color?: string;
}

export function HomeIcon({ size = 24, color = NAVY }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 11.5L12 4L20 11.5"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6 9.8V19.2C6 19.6 6.3 20 6.8 20H10V15.5C10 14.9 10.5 14.4 11.1 14.4H12.9C13.5 14.4 14 14.9 14 15.5V20H17.2C17.6 20 18 19.6 18 19.2V9.8"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="12" cy="4" r="1.1" fill={TEAL} />
    </Svg>
  );
}

export function ClassIcon({ size = 24, color = NAVY }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M2.5 8L12 4L21.5 8L12 12L2.5 8Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <Path
        d="M6 9.8V14.5C6 14.5 8 16.5 12 16.5C16 16.5 18 14.5 18 14.5V9.8"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M21.5 8V14" stroke={TEAL} strokeWidth="1.8" strokeLinecap="round" />
      <Circle cx="21.5" cy="16.3" r="1" fill={TEAL} />
    </Svg>
  );
}

export function PerformanceIcon({ size = 24, color = NAVY }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 20V20C3.4 20 3 19.6 3 19V19"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Rect x="4" y="14" width="3.2" height="6" rx="0.8" fill={color} />
      <Rect x="10.4" y="9.5" width="3.2" height="10.5" rx="0.8" fill="#2D4A8F" />
      <Rect x="16.8" y="5.5" width="3.2" height="14.5" rx="0.8" fill={TEAL} />
      <Path
        d="M4 11L9.5 6.2L14 8.8L20 3.5"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M16.5 3.5H20V7"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function LogoutIcon({ size = 24, color = NAVY }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M11 4H6C5.4 4 5 4.4 5 5V19C5 19.6 5.4 20 6 20H11"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M14.5 8.5L19 12L14.5 15.5"
        stroke={TEAL}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M9.5 12H19" stroke={TEAL} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

export { NAVY, TEAL };
