import { clearSession } from "@/server/auth/session-cookie";
import { route } from "@/server/api/route";

export const POST = route({}, async () => clearSession());
