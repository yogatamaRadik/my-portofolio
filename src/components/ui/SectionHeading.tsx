type SectionHeadingProps = {
  eyebrow: string;
  title: string;
};

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <p className="font-mono text-sm tracking-widest text-zinc-500">
        <span className="text-accent">{eyebrow}</span> / {title.toLowerCase()}
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
        {title}
      </h2>
    </div>
  );
}