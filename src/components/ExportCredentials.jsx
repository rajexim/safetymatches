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
