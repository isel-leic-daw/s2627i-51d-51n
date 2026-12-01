import type { ReactNode } from "react";
import { useAuthentication } from "./authentication";
import { Navigate, useLocation } from "react-router";

type RequireAuthenticationProps = {
  children: ReactNode;
};
export function RequireAuthentication({
  children,
}: RequireAuthenticationProps) {
  const [username] = useAuthentication(); // from our own context
  const location = useLocation(); // from React Router
  if (username) {
    return children;
  } else {
    // The complete location (pathname, search, and hash) is passed to the login page,
    // so that it can redirect back after a successful login.
    return (
      <Navigate
        to="/login"
        state={{ source: location }}
        replace={true}
      />
    );
  }
}
