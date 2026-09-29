/** Own glyphs per app for the reader's mark (the data's legacy icon names are ignored, as in the prototype). */
const MARKS: Record<string, React.ReactNode> = {
  hyper: (
    <>
      <path d="M3 12h6M9 12l6-6h6M9 12l6 6h6" />
      <circle cx="21" cy="6" r="1.4" />
      <circle cx="21" cy="18" r="1.4" />
    </>
  ),
  vibeman: (
    <>
      <circle cx="17" cy="12" r="3" />
      <path d="M5 5l9 5.5M5 19l9-5.5M3 12h11" />
      <circle cx="5" cy="5" r="1.2" />
      <circle cx="5" cy="19" r="1.2" />
      <circle cx="3.5" cy="12" r="1.2" />
    </>
  ),
  fa: (
    <>
      <path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  nexus: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 12V6.5M12 12l4 2.2" />
    </>
  ),
  sentinel: <path d="M4 10v4M7.5 7v10M11 4v16M14.5 8v8M18 6v12M21 10v4" />,
  "simple-crm": (
    <>
      <circle cx="6" cy="6.5" r="2.4" />
      <circle cx="18" cy="6.5" r="2.4" />
      <circle cx="12" cy="18" r="2.4" />
      <path d="M8.3 7.2l7.4 0M7 8.7l3.9 7.2M17 8.7l-3.9 7.2" />
    </>
  ),
  "pdf-toolkit": (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 12h6M9 16h4" />
    </>
  ),
  newsletter: (
    <>
      <path d="M3 6h18v12H3z" />
      <path d="M3 7l9 6.5L21 7" />
    </>
  ),
  "social-scheduler": (
    <>
      <circle cx="12" cy="14" r="5.5" />
      <circle cx="6.5" cy="7" r="2.6" />
      <circle cx="17.5" cy="7" r="2.6" />
    </>
  ),
  appointments: (
    <>
      <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
      <circle cx="14.5" cy="15" r="1.6" />
    </>
  ),
};

export function AppMark({ id, name }: { id: string; name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {MARKS[id] ?? (
        <>
          <circle cx="12" cy="12" r="8" />
          <text x="12" y="16" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none">
            {name.charAt(0)}
          </text>
        </>
      )}
    </svg>
  );
}
