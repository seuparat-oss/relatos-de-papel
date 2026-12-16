export function BookLogoIcon({ width = 24, height = 24, className = "", ...props }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M2 5.5C4.5 4.5 9.5 4.5 12 6.5V19.5C9.5 17.5 4.5 17.5 2 18.5V5.5Z" />
      <path d="M22 5.5C19.5 4.5 14.5 4.5 12 6.5V19.5C14.5 17.5 19.5 17.5 22 18.5V5.5Z" />
    </svg>
  );
}

export function SearchIcon({ width = 16, height = 16, className = "", ...props }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

export function BagIcon({ width = 16, height = 16, className = "", ...props }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M6 7h12l-1 13H7L6 7z" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" />
    </svg>
  );
}