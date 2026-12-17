import { usernameSchema } from "../schemas/onboarding.schema";

export const buildUsernameSuggestions = (username: string, lastName: string) => {
  const last = lastName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  return [last && `${username}.${last}`, last && `${username}_${last[0]}`, `its${username}`].filter(
    (s): s is string => !!s && usernameSchema.safeParse(s).success,
  );
};

interface UsernameSuggestionsProps {
  suggestions: string[];
  onPick: (username: string) => void;
}

export function UsernameSuggestions({ suggestions, onPick }: UsernameSuggestionsProps) {
  if (!suggestions.length) return null;
  return (
    <div className="animate-fade-in text-caption text-content-secondary flex flex-wrap items-center gap-2">
      Try:
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onPick(s)}
          className="bg-surface-subtle text-content hover:bg-surface-muted rounded-full border px-2.5 py-1 transition-colors"
        >
          {s}
        </button>
      ))}
    </div>
  );
}
