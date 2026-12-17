interface IdentityChipProps {
  value: string;
  onEdit: () => void;
}

export function IdentityChip({ value, onEdit }: IdentityChipProps) {
  return (
    <div className="bg-surface-muted flex h-14 items-center justify-between gap-3 rounded-sm px-4">
      <span className="text-body text-content truncate">{value}</span>
      <button
        type="button"
        onClick={onEdit}
        className="text-body text-content shrink-0 font-semibold hover:underline"
      >
        Edit
      </button>
    </div>
  );
}
