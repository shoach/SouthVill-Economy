import React from 'react';
import { ItemIconKey } from '../data/economyData';

interface ItemArtworkProps {
  icon: ItemIconKey;
  className?: string;
}

export const ItemArtwork: React.FC<ItemArtworkProps> = ({
  icon,
  className = 'w-8 h-8',
}) => {
  switch (icon) {
    case 'basic-pickaxe':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M11 27L24 11" stroke="#8B5A2B" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M11 9.5C16.5 6.5 23.5 8 28 13.5C23 11.5 17 11.5 11 13.5V9.5Z"
            fill="#94A3B8"
            stroke="#475569"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="11.5" r="2" fill="#64748B" />
        </svg>
      );

    case 'old-pickaxe':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M10.5 27.5L23.5 11.5" stroke="#574332" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M10 10C15.5 6.8 23 8.2 27.5 13.5C22.2 11.6 16.5 11.8 10.5 13.8L10 10Z"
            fill="#78716C"
            stroke="#44403C"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M16 9.8L17.5 12" stroke="#44403C" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'golden-pickaxe':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M10.5 27.5L23.5 11.5" stroke="#854D0E" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M10 10C16 6.5 23.5 8 28 13.8C22.5 11.5 16.5 11.5 10.5 13.5L10 10Z"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M16 9.5L22 10.5" stroke="#FEF08A" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'angel-pickaxe':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M10.5 27.5L23.5 11.5" stroke="#CBD5E1" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M9.5 10.5C15.5 6 24 7.8 28.5 14C22.8 11.2 16.5 11.4 10.2 14L9.5 10.5Z"
            fill="#FEF08A"
            stroke="#CA8A04"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M23.5 11.5L26 8.5" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="22.5" cy="11.5" r="2.2" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="1.2" />
        </svg>
      );

    case 'basic-axe':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M11 28L23 11" stroke="#8B5A2B" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M19 8.5L27 12.5C26 16.5 23.5 19 19.5 19.5L17.5 13L19 8.5Z"
            fill="#94A3B8"
            stroke="#475569"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'burger':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M7 16C7 10.5 11.5 8 18 8C24.5 8 29 10.5 29 16H7Z" fill="#D97706" stroke="#92400E" strokeWidth="1.4" />
          <circle cx="13" cy="12" r="0.9" fill="#FEF3C7" />
          <circle cx="18" cy="11" r="0.9" fill="#FEF3C7" />
          <circle cx="23" cy="12.5" r="0.9" fill="#FEF3C7" />
          <path d="M6.5 18.5C9 17.2 11 19.5 13.5 18.5C16 17.5 18 19.5 20.5 18.5C23 17.5 25.5 19.5 29.5 18.5" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="6.5" y="20" width="23" height="4" rx="2" fill="#78350F" />
          <path d="M7 24.5H29C29 27 26.5 28 18 28C9.5 28 7 27 7 24.5Z" fill="#D97706" stroke="#92400E" strokeWidth="1.4" />
        </svg>
      );

    case 'mineral-water':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="15" y="5" width="6" height="3.5" rx="1" fill="#0284C7" />
          <path
            d="M14 8.5H22L24 13V28.5C24 29.6 23.1 30.5 22 30.5H14C12.9 30.5 12 29.6 12 28.5V13L14 8.5Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="1.5"
          />
          <rect x="12.5" y="16" width="11" height="7" fill="#38BDF8" fillOpacity="0.65" />
          <line x1="15" y1="19.5" x2="21" y2="19.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'bandage':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-35 18 18)">
            <rect x="6" y="12.5" width="24" height="11" rx="5.5" fill="#FDE6D2" stroke="#D99B72" strokeWidth="1.5" />
            <rect x="13.5" y="13.5" width="9" height="9" rx="1.5" fill="#FFF7ED" stroke="#E2B491" strokeWidth="1.2" />
            <circle cx="16.2" cy="16.2" r="0.8" fill="#D99B72" />
            <circle cx="19.8" cy="16.2" r="0.8" fill="#D99B72" />
            <circle cx="16.2" cy="19.8" r="0.8" fill="#D99B72" />
            <circle cx="19.8" cy="19.8" r="0.8" fill="#D99B72" />
          </g>
        </svg>
      );

    case 'usb':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="6" width="8" height="6" rx="1" fill="#CBD5E1" stroke="#475569" strokeWidth="1.4" />
          <rect x="15.8" y="8" width="1.6" height="2" fill="#475569" />
          <rect x="18.6" y="8" width="1.6" height="2" fill="#475569" />
          <rect x="11.5" y="12" width="13" height="17" rx="2.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="15" y="16" width="6" height="7" rx="1" fill="#334155" />
        </svg>
      );

    case 'diamond':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <polygon
            points="11,9 25,9 30,15.5 18,28.5 6,15.5"
            fill="#7DD3FC"
            stroke="#0284C7"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="11,9 25,9 22,15.5 14,15.5" fill="#BAE6FD" />
          <polyline points="6,15.5 30,15.5" stroke="#0284C7" strokeWidth="1.3" />
          <polyline points="14,15.5 18,28.5 22,15.5" stroke="#0284C7" strokeWidth="1.3" />
        </svg>
      );

    case 'gold':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <polygon
            points="10,13 26,13 30,24 6,24"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="12,15 24,15 26,19 10,19" fill="#FEF08A" />
        </svg>
      );

    case 'silver':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <polygon
            points="10,13 26,13 30,24 6,24"
            fill="#E2E8F0"
            stroke="#64748B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="12,15 24,15 26,19 10,19" fill="#F8FAFC" />
        </svg>
      );

    case 'iron':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <polygon
            points="10,13 26,13 30,24 6,24"
            fill="#94A3B8"
            stroke="#334155"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="12,15 24,15 26,19 10,19" fill="#CBD5E1" />
        </svg>
      );

    case 'log1':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="12" width="22" height="12" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="1.5" />
          <ellipse cx="10.5" cy="18" rx="3.5" ry="6" fill="#FDE68A" stroke="#78350F" strokeWidth="1.4" />
          <ellipse cx="10.5" cy="18" rx="1.6" ry="3" fill="none" stroke="#92400E" strokeWidth="1" />
          <line x1="16" y1="15.5" x2="25" y2="15.5" stroke="#78350F" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="18" y1="20.5" x2="26" y2="20.5" stroke="#78350F" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'rock':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <polygon
            points="7,24 10,13 18,9 26,13 29,24 19,27"
            fill="#94A3B8"
            stroke="#475569"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polyline points="10,13 18,17 26,13" stroke="#64748B" strokeWidth="1.2" />
          <line x1="18" y1="17" x2="19" y2="27" stroke="#64748B" strokeWidth="1.2" />
        </svg>
      );

    case 'crystal-rock':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <polygon
            points="7,25 10,14 18,10 26,14 29,25 19,27"
            fill="#94A3B8"
            stroke="#475569"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="15,15 18,7 22,15 19,20" fill="#A855F7" stroke="#6B21A8" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="21,17 25,11 27,18 23,21" fill="#C084FC" stroke="#6B21A8" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );

    case 'nothing':
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="9" stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="3 3" />
          <line x1="13" y1="18" x2="23" y2="18" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
};
