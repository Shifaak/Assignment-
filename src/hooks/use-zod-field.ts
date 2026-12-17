import { useState, type ChangeEvent } from "react";
import type { z } from "zod";

export function useZodField<S extends z.ZodType<string>>(schema: S, initial = "") {
  const [value, setValue] = useState(initial);
  const [touched, setTouched] = useState(false);
  const result = schema.safeParse(value);

  return {
    value,
    valid: result.success,
    data: result.success ? (result.data as z.output<S>) : undefined,
    error: touched && value && !result.success ? result.error.issues[0].message : undefined,
    reset: () => (setValue(""), setTouched(false)),
    inputProps: {
      value,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value),
      onBlur: () => setTouched(true),
    },
  };
}
