export type Mood = "senang" | "biasa" | "sedih";

const MULUT: Record<Mood, string> = {
  senang: "M24 41q8 8 16 0",
  biasa: "M26 44h12",
  sedih: "M25 46q7-7 14 0",
};

export default function Maskot({
  mood = "senang",
  className = "",
}: {
  mood?: Mood;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 72"
      className={`animate-goyang ${className}`}
      role="img"
      aria-label="Maskot Untung.in"
    >
      <path d="M32 16V9" stroke="var(--reseda)" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 10c0-6 5-9.5 11-8.5 0 6-4 9.5-11 8.5Z" fill="var(--sage)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M32 12c0-5-4-8-10-7 0 5 4 8 10 7Z" fill="var(--reseda)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="32" cy="42" r="26" fill="var(--rose)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="32" cy="42" r="20" fill="var(--surface)" stroke="var(--coral)" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="24" cy="35" r="2.4" fill="var(--ink)" />
      <circle cx="40" cy="35" r="2.4" fill="var(--ink)" />
      <ellipse cx="19" cy="42" rx="3.5" ry="2.2" fill="var(--coral)" opacity="0.7" />
      <ellipse cx="45" cy="42" rx="3.5" ry="2.2" fill="var(--coral)" opacity="0.7" />
      <path d={MULUT[mood]} fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
