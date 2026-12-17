export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public status = 0,
    public fields?: Record<string, string[]>,
  ) {
    super(message);
  }
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
}

export async function api<T>(
  path: string,
  { method = "POST", body, signal }: RequestOptions = {},
): Promise<T> {
  const isForm = body instanceof FormData;
  let response: Response;

  try {
    response = await fetch(`/api${path}`, {
      method,
      signal,
      headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError("network", "Check your connection and try again.");
  }

  const json = await response.json().catch(() => null);
  if (!response.ok) {
    const e = json?.error;
    if (response.status === 401 && typeof window !== "undefined") {
      // A hard navigation on purpose: it also clears every cached query from the expired session.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/login?expired=1");
    }
    throw new ApiError(
      e?.code ?? "unknown",
      e?.message ?? "Something went wrong. Please try again.",
      response.status,
      e?.fields,
    );
  }
  return json?.data as T;
}

export const errorMessage = (error: unknown) =>
  error instanceof ApiError ? error.message : undefined;
