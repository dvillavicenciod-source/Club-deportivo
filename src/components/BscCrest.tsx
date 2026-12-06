import type { ContractCategoryId } from '../types/clm';
import {
  Award,
  Briefcase,
  CreditCard,
  FileCheck2,
  Handshake,
  Shield,
  Truck,
} from 'lucide-react';

export function BscCrest({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Escudo Barcelona Sporting Club"
    >
      {/* Outer shield */}
      <path
        d="M32 3L58 11V34C58 50.5 46.8 62.6 32 69C17.2 62.6 6 50.5 6 34V11L32 3Z"
        fill="#FFED00"
        stroke="#111215"
        strokeWidth="3"
      />
      {/* Inner crest border */}
      <path
        d="M32 7.5L53.5 14.2V33.8C53.5 47.8 44 58.2 32 64C20 58.2 10.5 47.8 10.5 33.8V14.2L32 7.5Z"
        fill="#111215"
      />
      {/* Top left red/yellow Catalan-style stripes */}
      <clipPath id="bsc-top-left">
        <path d="M12.5 15.5L31.5 9.8V31H12.5V15.5Z" />
      </clipPath>
      <g clipPath="url(#bsc-top-left)">
        <rect x="12" y="9" width="20" height="23" fill="#FFED00" />
        <rect x="15.5" y="9" width="3" height="23" fill="#D91E2A" />
        <rect x="21.5" y="9" width="3" height="23" fill="#D91E2A" />
        <rect x="27.5" y="9" width="3" height="23" fill="#D91E2A" />
      </g>
      {/* Top right Guayaquil-inspired dark/gold badge */}
      <path d="M32.5 9.8L51.5 15.5V31H32.5V9.8Z" fill="#D91E2A" />
      <path d="M38 19.5L42 17L46 19.5L44.5 24.5H39.5L38 19.5Z" fill="#FFED00" />
      {/* Bottom yellow & black stripes */}
      <clipPath id="bsc-bottom">
        <path d="M12.5 32.5H51.5V34C51.5 46.5 43 55.8 32 61.5C21 55.8 12.5 46.5 12.5 34V32.5Z" />
      </clipPath>
      <g clipPath="url(#bsc-bottom)">
        <rect x="12" y="32" width="40" height="31" fill="#FFED00" />
        <rect x="17" y="32" width="5" height="31" fill="#111215" />
        <rect x="29.5" y="32" width="5" height="31" fill="#111215" />
        <rect x="42" y="32" width="5" height="31" fill="#111215" />
      </g>
      {/* Center BSC band */}
      <rect x="12" y="27" width="40" height="10" rx="2" fill="#111215" stroke="#FFED00" strokeWidth="1.5" />
      <text
        x="32"
        y="34.5"
        textAnchor="middle"
        fill="#FFED00"
        fontSize="8.5"
        fontWeight="900"
        fontFamily="Montserrat, sans-serif"
        letterSpacing="1.2"
      >
        BSC
      </text>
    </svg>
  );
}

export function ModuleIcon({
  category,
  className = 'w-4 h-4',
}: {
  category: ContractCategoryId;
  className?: string;
}) {
  switch (category) {
    case 'jugadores':
      return <Shield className={className} />;
    case 'auspicios':
      return <Award className={className} />;
    case 'administradores':
      return <Briefcase className={className} />;
    case 'creditos':
      return <CreditCard className={className} />;
    case 'licencias':
      return <FileCheck2 className={className} />;
    case 'acuerdos_pagos':
      return <Handshake className={className} />;
    case 'proveedores':
      return <Truck className={className} />;
  }
}
