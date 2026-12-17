import { useState } from "react";
import type { Identity } from "../schemas/auth.schema";

export type AuthStep = "identify" | "login" | "signup" | "otp" | "forgot" | "forgot-sent";

const BACK: Record<AuthStep, AuthStep | null> = {
  identify: null,
  login: "identify",
  signup: "identify",
  otp: "identify",
  forgot: "login",
  "forgot-sent": "login",
};

export function useAuthFlow() {
  const [state, setState] = useState<{ step: AuthStep; identity?: Identity }>({ step: "identify" });

  const go = (step: AuthStep, identity = state.identity) => setState({ step, identity });
  const back = () => {
    const previous = BACK[state.step];
    if (previous) go(previous);
  };

  return { ...state, go, back };
}
