interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-6 sm:mb-8">
      <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[var(--foreground-muted)] max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}
