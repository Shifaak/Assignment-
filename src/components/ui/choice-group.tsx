import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ChoiceGroupProps<T extends string> {
  label: string;
  name: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  renderOption: (option: { value: T; label: string }, checked: boolean) => ReactNode;
  className?: string;
  optionClassName?: string;
  legendClassName?: string;
}

export function ChoiceGroup<T extends string>({
  label,
  name,
  value,
  options,
  onChange,
  renderOption,
  className,
  optionClassName,
  legendClassName,
}: ChoiceGroupProps<T>) {
  return (
    <fieldset className="flex flex-col">
      <legend className={cn("text-small text-content-secondary mb-3 font-medium", legendClassName)}>
        {label}
      </legend>
      <div className={className}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "has-focus-visible:outline-content cursor-pointer rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2",
              optionClassName,
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {renderOption(option, option.value === value)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
