import React, { useId } from 'react';

interface Props {
  size?: number;
  className?: string;
}

export default function LogoMark({ size = 36, className }: Props) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" role="img" aria-label="Bharat Civic Mitra" className={className}>
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e58f5b" />
          <stop offset="1" stopColor="#9b7ede" />
        </linearGradient>
        <linearGradient id={`pin${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill={`url(#bg${id})`} />
      <path d="M96 436C190 384 322 474 416 414" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="14" strokeLinecap="round" strokeDasharray="1 28" />
      <path d="M256 78C178 78 122 136 122 210C122 292 214 366 256 424C298 366 390 292 390 210C390 136 334 78 256 78Z" fill={`url(#pin${id})`} />
      <circle cx="256" cy="208" r="72" fill={`url(#bg${id})`} />
      <rect x="232" y="164" width="48" height="78" rx="24" fill="#fff" fillOpacity=".95" />
      <path d="M214 218c0 32 18 52 42 52s42-20 42-52M256 270v28M232 298h48" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      <path d="M204 190c-12 8-20 22-20 38M308 190c12 8 20 22 20 38" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".9" />
      <path d="M404 74l8 22 22 8-22 8-8 22-8-22-22-8 22-8z" fill="#fff" />
    </svg>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-bold tracking-tight ${className}`}>
      Bharat <span className="bg-gradient-to-r from-[#f5c36b] to-[#d8b4fe] bg-clip-text text-transparent">Civic Mitra</span>
    </span>
  );
}
