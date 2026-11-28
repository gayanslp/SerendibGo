export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action = null,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'space-y-3' : 'space-y-3 max-w-2xl'}>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ocean-950 leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-base text-ocean-900/75 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
