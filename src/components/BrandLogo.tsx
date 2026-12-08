import React from 'react';

interface BrandLogoProps {
  className?: string;
  markOnly?: boolean;
}

export function BrandMark({className = 'h-7 w-7'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="32"
        height="32"
        rx="7"
        className="fill-[#171923] dark:fill-[#252F40]"
      />
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="6.5"
        className="stroke-transparent dark:stroke-[#303B4B]"
      />
      <rect x="6" y="7" width="11" height="3" rx="1" fill="#F4F6FC" />
      <rect x="6" y="14.5" width="8.5" height="3" rx="1" fill="#8B75E8" />
      <rect x="6" y="22" width="11" height="3" rx="1" fill="#F4F6FC" />
      <path
        d="M19.5 7H22.5L26 17.5V7H28.5V25H25.5L22 14.5V25H19.5V7Z"
        className="fill-[#6C55DE] dark:fill-[#8876D1]"
      />
    </svg>
  );
}

export function BrandLogo({className = '', markOnly = false}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <BrandMark className="h-7 w-7 shrink-0" />
      {!markOnly && (
        <span
          className="text-[17px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]"
          style={{fontFamily: 'var(--font-display)'}}
        >
          EN <span className="font-normal text-[var(--text-secondary)]">Labs</span>
        </span>
      )}
    </span>
  );
}
