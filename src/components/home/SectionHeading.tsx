interface SectionHeadingProps {
  title: React.ReactNode;
  /** Plain name of the section, set quietly under the title. */
  label: string;
  action?: React.ReactNode;
}

export default function SectionHeading({ title, label, action }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-14">
      <div>
        <h2 className="text-[clamp(2.1rem,8vw,2.6rem)] leading-[1.05] font-normal lg:text-[clamp(2.75rem,3.7vw,3.5rem)]">
          {title}
        </h2>
        <p className="mt-2 text-muted-foreground">{label}</p>
      </div>
      {action}
    </div>
  );
}
