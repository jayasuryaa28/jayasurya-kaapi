export function Starburst({ size = 28, color = '#F2B705', spin = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`starburst ${spin ? 'starburst--spin' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M50 0L58.5 34.5L85.4 14.6L65.5 41.5L100 50L65.5 58.5L85.4 85.4L58.5 65.5L50 100L41.5 65.5L14.6 85.4L34.5 58.5L0 50L34.5 41.5L14.6 14.6L41.5 34.5L50 0Z"
        fill={color}
      />
    </svg>
  );
}
