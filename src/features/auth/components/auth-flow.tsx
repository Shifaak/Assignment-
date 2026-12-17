"use client";

import { Card } from "@/components/ui/card";
import { useAuthFlow } from "../hooks/use-auth-flow";
import { ForgotPasswordStep, ResetSentStep } from "./forgot-password-steps";
import { IdentifyStep } from "./identify-step";
import { LoginStep } from "./login-step";
import { OtpStep } from "./otp-step";
import { SessionNotice } from "./session-notice";
import { SignupStep } from "./signup-step";

export function AuthFlow() {
  const { step, identity, go, back } = useAuthFlow();
  const value = identity?.value ?? "";

  return (
    <div className="flex w-full max-w-140 flex-col gap-4">
      <SessionNotice />
      <Card className="overflow-hidden">
        <div key={step} className="animate-step-in">
          {step === "identify" && (
            <IdentifyStep
              onIdentified={(id, exists) =>
                go(id.type === "phone" ? "otp" : exists ? "login" : "signup", id)
              }
            />
          )}
          {step === "login" && (
            <LoginStep email={value} onBack={back} onForgot={() => go("forgot")} />
          )}
          {step === "signup" && <SignupStep email={value} onBack={back} />}
          {step === "otp" && <OtpStep phone={value} onBack={back} />}
          {step === "forgot" && (
            <ForgotPasswordStep email={value} onBack={back} onSent={() => go("forgot-sent")} />
          )}
          {step === "forgot-sent" && <ResetSentStep email={value} onBack={back} />}
        </div>
      </Card>
    </div>
  );
}
