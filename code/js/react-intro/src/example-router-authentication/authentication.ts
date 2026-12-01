import { createContext, useContext } from 'react';

export type AuthenticationState = {
  /** read the currently authenticated user, or `undefined` if no authenticated user exists */
  username: string | undefined;
  /** set the currently authenticated user or logout (set `undefined`) */
  setUsername: (username: string | undefined) => void;
};

/**
 * `undefined` as default value, so that a missing provider is detected by `useAuthentication`.
 */
export const AuthenticationContext = createContext<AuthenticationState | undefined>(undefined);

/**
 * Custom hook to access the authentication state
 * @returns a pair with the currently authenticated user and a function to set it
 */
export function useAuthentication(): [string | undefined, (value: string | undefined) => void] {
  const state = useContext(AuthenticationContext);
  if (state === undefined) {
    throw new Error('useAuthentication must be used inside an AuthenticationProvider');
  }
  return [state.username, state.setUsername];
}
