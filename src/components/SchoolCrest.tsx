interface SchoolCrestProps {
  className?: string;
  variant?: 'navy' | 'gold';
}

/**
 * Placeholder school emblem for Bright International School.
 * Replace with the school's official crest SVG or PNG once supplied.
 */
export function SchoolCrest({ className = 'w-9 h-9', variant = 'navy' }: SchoolCrestProps) {
  const shieldFill = variant === 'navy' ? '#0B1F3A' : '#132E52';
  const strokeColor = '#C69214';
  const bookFill = '#F8F9FC';

  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 2L4 8V21C4 31.2 10.8 39.2 20 42C29.2 39.2 36 31.2 36 21V8L20 2Z"
        fill={shieldFill}
        stroke={strokeColor}
        strokeWidth="2.2"
      />
      <path
        d="M20 8.5L22.2 13L27 13.7L23.5 17.1L24.3 21.8L20 19.5L15.7 21.8L16.5 17.1L13 13.7L17.8 13L20 8.5Z"
        fill={strokeColor}
      />
      <path
        d="M11 26.5C14 25.3 17.2 25.8 20 27.5C22.8 25.8 26 25.3 29 26.5V33C26 31.9 22.8 32.3 20 33.8C17.2 32.3 14 31.9 11 33V26.5Z"
        fill={bookFill}
      />
      <line x1="20" y1="27.5" x2="20" y2="33.8" stroke={shieldFill} strokeWidth="1.2" />
    </svg>
  );
}
