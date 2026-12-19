"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";

/** Called with the destination instead of navigating while changes are unsaved. */
type Intercept = (href: string) => void;
type Guard = {
  setIntercept: (intercept: Intercept | null) => void;
  onLinkClick: (event: MouseEvent, href: string) => void;
};

const GuardContext = createContext<Guard | null>(null);

export function NavigationGuardProvider({ children }: { children: ReactNode }) {
  const intercept = useRef<Intercept | null>(null);

  const setIntercept = useCallback((next: Intercept | null) => {
    intercept.current = next;
  }, []);
  const onLinkClick = useCallback((event: MouseEvent, href: string) => {
    const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0;
    if (!intercept.current || opensElsewhere) return;
    event.preventDefault();
    intercept.current(href);
  }, []);
  const guard = useMemo(() => ({ setIntercept, onLinkClick }), [setIntercept, onLinkClick]);

  return <GuardContext.Provider value={guard}>{children}</GuardContext.Provider>;
}

export function useNavigationGuard(): Guard {
  const guard = useContext(GuardContext);
  if (!guard) throw new Error("useNavigationGuard must be used inside NavigationGuardProvider");
  return guard;
}

/** Hands guarded link clicks to `onAttempt`, and warns on tab close, while `active`. */
export function useUnsavedChanges(active: boolean, onAttempt: Intercept): void {
  const { setIntercept } = useNavigationGuard();

  useEffect(() => {
    if (!active) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    setIntercept(onAttempt);
    window.addEventListener("beforeunload", warn);
    return () => {
      setIntercept(null);
      window.removeEventListener("beforeunload", warn);
    };
  }, [active, onAttempt, setIntercept]);
}
