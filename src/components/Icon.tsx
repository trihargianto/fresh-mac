const paths = {
  check: <path d="M4 10.5 8 14.5 16 6" />,
  plus: <path d="M10 4v12M4 10h12" />,
  link: (
    <>
      <path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5L10 5" />
      <path d="M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l1-1" />
    </>
  ),
  external: <path d="M7 5h8v8M15 5 5 15" />,
  arrow: <path d="M4 10h12M11 5l5 5-5 5" />,
  copy: (
    <>
      <rect x="7" y="7" width="9" height="9" rx="2" />
      <path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7" />
    </>
  ),
  download: <path d="M10 4v9M6 9.5l4 4 4-4M4.5 16h11" />,
  search: (
    <>
      <circle cx="9" cy="9" r="5" />
      <path d="m13 13 3.5 3.5" />
    </>
  ),
  alert: <path d="M10 6v5M10 14h.01" />,
  chevron: <path d="M5.5 12.5 10 8l4.5 4.5" />,
  close: <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 16, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={`icon${className ? ` ${className}` : ""}`}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
