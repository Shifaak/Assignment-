import { useRouter } from "next/navigation";
import type { AuthResult } from "../api/auth.api";

export function useAuthRedirect() {
  const router = useRouter();
  return ({ next }: AuthResult) => router.replace(next);
}
