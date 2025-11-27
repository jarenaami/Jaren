type SectionCardProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
  actionSlot?: React.ReactNode;
};

export function SectionCard({ title, description, children, actionSlot }: SectionCardProps) {
  return (
    <section className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 flex flex-col gap-4">
      <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          {description && <p className="text-sm text-slate-500">{description}</p>}
        </div>
        {actionSlot}
      </div>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}

