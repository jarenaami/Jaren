type BadgeProps = {
  label: string;
  scheme?: "primary" | "secondary" | "accent";
};

const colors: Record<Required<BadgeProps>["scheme"], string> = {
  primary: "bg-primary text-white",
  secondary: "bg-slate-200 text-slate-700",
  accent: "bg-accent text-white"
};

export function Badge({ label, scheme = "secondary" }: BadgeProps) {
  return (
    <span className={`text-xs font-semibold tracking-wide px-2 py-1 rounded ${colors[scheme]}`}>
      {label}
    </span>
  );
}

