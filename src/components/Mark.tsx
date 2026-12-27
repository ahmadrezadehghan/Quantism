export default function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 62 36" aria-hidden="true" className={className} fill="currentColor">
      <path d="M1 34 20 3.7A5.8 5.8 0 0 1 24.9 1H30l5.8 33h-9l-3.4-22.4L10.7 34H1Z" />
      <path d="M18.7 25.4h11.9l1.2 6.1H15zM33.4 1h9.3c11.7 0 18.6 6.8 17.8 16.6C59.8 27.1 52.2 34 40.9 34h-2.2l-1.3-7.6H41c6.1 0 10.2-3.5 10.8-8.7.6-5.7-3.1-9-9.7-9h-7.3z" />
    </svg>
  );
}
