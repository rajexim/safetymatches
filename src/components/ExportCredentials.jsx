const MARKS = [
  {
    src: '/assets/images/certificates/one-star-export-house.jpg',
    alt: 'Government recognised One Star Export House',
    label: 'One Star Export House'
  },
  {
    src: '/assets/images/certificates/aeo.jpg',
    alt: 'Authorised Economic Operator (AEO)',
    label: 'Authorised Economic Operator'
  }
];

export default function ExportCredentials({ variant = 'card' }) {
  if (variant === 'side') {
    return (
      <aside
        aria-label="Export credentials"
        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-1.5 sm:gap-2 rounded-r-xl border border-l-0 border-slate-200 bg-white/95 p-1 sm:p-1.5 shadow-lg shadow-slate-900/15 backdrop-blur"
      >
        {MARKS.map((mark) => (
          <img
            key={mark.src}
            src={mark.src}
            alt={mark.alt}
            title={mark.label}
            width={80}
            height={48}
            loading="lazy"
            decoding="async"
            className="w-11 sm:w-16 lg:w-20 h-auto rounded object-contain"
          />
        ))}
      </aside>
    );
  }

  if (variant === 'header') {
    return (
      <span className="inline-flex items-center gap-1.5 shrink-0">
        {MARKS.map((mark) => (
          <img
            key={mark.src}
            src={mark.src}
            alt={mark.alt}
            title={mark.label}
            width={variant === 'header' ? 72 : 220}
            height={28}
            className="h-7 w-auto rounded bg-white p-0.5 object-contain"
          />
        ))}
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {MARKS.map((mark) => (
        <img
          key={mark.src}
          src={mark.src}
          alt={mark.alt}
          width={220}
          height={88}
          className="h-16 sm:h-20 w-auto max-w-[200px] sm:max-w-[240px] rounded-xl border border-slate-200 bg-white object-contain p-1.5 shadow-xs"
        />
      ))}
    </div>
  );
}
