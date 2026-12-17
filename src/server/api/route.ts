import { connection, NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUserId } from "../auth/session-cookie";
import { rateLimit } from "./rate-limit";

export class HttpError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public fields?: Record<string, string[]>,
  ) {
    super(message);
  }
}

interface RouteOptions<S extends z.ZodType> {
  schema?: S;
  auth?: boolean;
  limit?: { max: number; windowMs: number };
  maxBytes?: number;
}

interface RouteContext<S extends z.ZodType> {
  body: z.infer<S>;
  req: NextRequest;
  userId: string;
  params: Record<string, string>;
}

const clientIp = (req: NextRequest) =>
  req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";

function assertSameOrigin(req: NextRequest) {
  if (req.method === "GET" || req.method === "HEAD") return;
  const origin = req.headers.get("origin");
  if (!origin || new URL(origin).host !== req.headers.get("host")) {
    throw new HttpError(403, "forbidden", "Request blocked");
  }
}

async function parseBody<S extends z.ZodType>(
  req: NextRequest,
  schema: S,
  maxBytes: number,
): Promise<z.infer<S>> {
  if (Number(req.headers.get("content-length") ?? 0) > maxBytes)
    throw new HttpError(413, "too_large", "Request too large");
  const json = await req.json().catch(() => ({}));
  const result = schema.safeParse(json);
  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error as z.ZodError);
    throw new HttpError(
      422,
      "validation_error",
      result.error.issues[0]?.message ?? "Invalid request",
      fieldErrors as Record<string, string[]>,
    );
  }
  return result.data;
}

export function route<S extends z.ZodType = z.ZodUndefined>(
  { schema, auth, limit, maxBytes = 16_384 }: RouteOptions<S>,
  handler: (ctx: RouteContext<S>) => Promise<unknown>,
) {
  return async (req: NextRequest, segment?: { params: Promise<Record<string, string>> }) => {
    await connection();
    try {
      assertSameOrigin(req);

      if (limit) {
        const result = rateLimit(`${req.nextUrl.pathname}:${clientIp(req)}`, limit);
        if (!result.ok) {
          throw new HttpError(
            429,
            "rate_limited",
            `Too many attempts. Try again in ${result.retryAfter}s.`,
          );
        }
      }

      const userId = await getSessionUserId();
      if (auth && !userId)
        throw new HttpError(401, "unauthenticated", "Please sign in to continue");

      const body = (schema ? await parseBody(req, schema, maxBytes) : undefined) as z.infer<S>;
      const params = (await segment?.params) ?? {};
      const data = await handler({ body, req, userId: userId ?? "", params });
      return NextResponse.json({ data: data ?? null });
    } catch (error) {
      if (error instanceof HttpError) {
        return NextResponse.json(
          { error: { code: error.code, message: error.message, fields: error.fields } },
          { status: error.status },
        );
      }
      console.error(error);
      return NextResponse.json(
        { error: { code: "internal", message: "Something went wrong. Please try again." } },
        { status: 500 },
      );
    }
  };
}
