import React from 'react';

interface NobleLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const NobleLogo: React.FC<NobleLogoProps> = ({ size = 'md', className = '' }) => {
  const dimensions = {
    sm: {
      mark: 'h-9 w-9 sm:h-10 sm:w-10',
      title: 'text-[17px] sm:text-[19px] tracking-[0.2em]',
      subtitle: 'text-[7.5px] sm:text-[8.5px] tracking-[0.31em]',
      gap: 'gap-2.5 sm:gap-3',
    },
    md: {
      mark: 'h-11 w-11',
      title: 'text-[22px] tracking-[0.2em]',
      subtitle: 'text-[9.5px] tracking-[0.31em]',
      gap: 'gap-3.5',
    },
    lg: {
      mark: 'h-14 w-14',
      title: 'text-[26px] sm:text-[28px] tracking-[0.2em]',
      subtitle: 'text-[10.5px] sm:text-[11px] tracking-[0.32em]',
      gap: 'gap-4',
    },
  }[size];

  return (
    <div
      className={`inline-flex items-center bg-transparent select-none ${dimensions.gap} ${className}`}
      aria-label="Noble Air Duct Cleaning"
    >
      {/* Bespoke geometric N monogram with aerodynamic airflow curves */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dimensions.mark} shrink-0`}
        aria-hidden="true"
      >
        {/* Left architectural pillar */}
        <path
          d="M11 54V17.5C11 13.4 13.9 10.5 18 10.5H20.2V54H11Z"
          fill="#F4F7F4"
        />
        {/* Right architectural pillar */}
        <path
          d="M43.8 10.5H53V47C53 51.1 50.1 54 46 54H43.8V10.5Z"
          fill="#F4F7F4"
        />
        {/* Primary Neon Lime aerodynamic S-curve diagonal forming the N */}
        <path
          d="M15.2 10.5C25.5 10.5 30.2 22.1 34.2 32.2C38.2 42.3 42.2 54 49.8 54H44.6C34.4 54 30.1 42.4 26.1 32.3C22.1 22.2 18.4 10.5 11 10.5H15.2Z"
          fill="#B5FF35"
        />
        {/* Precision laminar airflow sweep */}
        <path
          d="M5 29.2C14.5 20.5 23.8 18.5 32.2 25.8C39.1 31.8 46.8 32 58.5 23.8"
          stroke="#B5FF35"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Secondary lower airflow contour */}
        <path
          d="M21 48.2C28.6 43.8 36.5 44 44.5 49.2"
          stroke="#B5FF35"
          strokeOpacity="0.6"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      {/* Stacked NOBLE / AIR DUCT CLEANING typographic lockup */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-display)] font-bold text-[#F4F7F4] whitespace-nowrap ${dimensions.title}`}
        >
          NOBLE
        </span>
        <span
          className={`mt-1 font-[family-name:var(--font-sans)] font-semibold text-[#B5FF35] whitespace-nowrap ${dimensions.subtitle}`}
        >
          AIR DUCT CLEANING
        </span>
      </div>
    </div>
  );
};
