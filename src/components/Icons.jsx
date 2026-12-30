// Clean vector icons for Lanyard layout sections
export function GlobeIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="12" cy="12" rx="3.75" ry="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="3.512" y1="9" x2="20.488" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="3.512" y1="15" x2="20.488" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PlusBoxIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <line x1="3.75" y1="12" x2="20.25" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="12" y1="3.75" x2="12" y2="20.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowRightIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <line x1="3.75" y1="12" x2="13.5" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13.5 5.25L20.25 12L13.5 18.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <line x1="6" y1="18" x2="13.125" y2="10.875" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8.25 6H18V15.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkleIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.983 14.983L12.701 21.259C12.592 21.552 12.311 21.748 11.998 21.748C11.684 21.748 11.404 21.552 11.295 21.259L9.017 14.983L2.741 12.701C2.447 12.592 2.252 12.311 2.252 11.998C2.252 11.684 2.447 11.404 2.741 11.295L9.017 9.017L11.299 2.741C11.408 2.447 11.688 2.252 12.002 2.252C12.315 2.252 12.596 2.447 12.705 2.741L14.987 9.017L21.262 11.299C21.556 11.408 21.751 11.688 21.751 12.002C21.751 12.315 21.556 12.596 21.262 12.705Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
