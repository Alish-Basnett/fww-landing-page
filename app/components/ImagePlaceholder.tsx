// On-brand placeholder standing in for the portal screenshot and team/support
// photo (not supplied in the design handoff). Swap for a real <img> when assets
// land. Kept a server component — it's static.

export function ImagePlaceholder({ label, height }: { label: string; height?: number | string }) {
  return (
    <div
      style={{
        width: '100%',
        height: height ?? '100%',
        minHeight: 320,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        textAlign: 'center',
        padding: '24px',
        color: 'var(--color-neutral-600)',
        background:
          'repeating-linear-gradient(135deg, var(--color-neutral-100), var(--color-neutral-100) 14px, var(--color-neutral-200) 14px, var(--color-neutral-200) 28px)',
      }}
    >
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span style={{ fontSize: '13px', fontWeight: 600, maxWidth: '28ch' }}>{label}</span>
    </div>
  );
}
