import { useMemo, useState, type ReactNode } from "react";
import { AuthenticationContext, type AuthenticationState } from "./authentication";

type AuthenticationProviderProp = {
  children: ReactNode,
}
export function AuthenticationProvider({ children }: AuthenticationProviderProp) {
  const [username, setUsername] = useState<string | undefined>(undefined);
  // Only create a new context value when the username changes,
  // avoiding unnecessary re-renders of the context consumers.
  const value: AuthenticationState = useMemo(
    () => ({ username, setUsername }),
    [username]
  );
  return <AuthenticationContext value={value}>{children}</AuthenticationContext>;
}
