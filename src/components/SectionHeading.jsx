export default function SectionHeading({ title, children, className = '' }) {
  return (
    <div className={className}>
      <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
        {title}
      </h2>
      {children}
    </div>
  );
}
