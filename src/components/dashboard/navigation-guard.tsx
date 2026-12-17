"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";

/** Returns true when it took over the navigation (e.g. to show an unsaved-changes dialog). */
type Guard = (proceed: () => void) => boolean;

interface GuardContext {
  register: (guard: Guard | null) => void;
  navigate: (href: string) => void;
}

const Context = createContext<GuardContext | null>(null);

export function NavigationGuardProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const guard = useRef<Guard | null>(null);

  const register = useCallback((next: Guard | null) => void (guard.current = next), []);
  const navigate = useCallback(
    (href: string) => {
      const proceed = () => router.push(href);
      if (!guard.current?.(proceed)) proceed();
    },
    [router],
  );

  return <Context.Provider value={{ register, navigate }}>{children}</Context.Provider>;
}

export function useNavigationGuard() {
  const context = useContext(Context);
  if (!context) throw new Error("useNavigationGuard must be used inside NavigationGuardProvider");
  return context;
}

/** Registers a guard while `active`, and warns on tab close / reload. */
export function useUnsavedChangesGuard(active: boolean, guard: Guard) {
  const { register } = useNavigationGuard();
  const latest = useRef(guard);
  useEffect(() => void (latest.current = guard));

  useEffect(() => {
    if (!active) return;
    register((proceed) => latest.current(proceed));
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => {
      register(null);
      window.removeEventListener("beforeunload", warn);
    };
  }, [active, register]);
}

export function GuardedLink({ href, onClick, ...props }: ComponentProps<typeof Link>) {
  const { navigate } = useNavigationGuard();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
    if (e.defaultPrevented || modified || typeof href !== "string") return;
    e.preventDefault();
    navigate(href);
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
