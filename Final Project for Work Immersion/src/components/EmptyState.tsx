type EmptyStateProps = {
  message: string;
};

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="border border-dashed border-slate-300 rounded-lg p-4 text-center text-sm text-slate-500">
      {message}
    </div>
  );
}

