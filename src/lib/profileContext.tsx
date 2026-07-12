"use client";

import { createContext, useContext } from "react";
import type { StoredUser } from "./auth";

export const ProfileUserContext = createContext<StoredUser | null>(null);

export function useProfileUser(): StoredUser {
  const user = useContext(ProfileUserContext);
  if (!user) {
    throw new Error("useProfileUser must be used within profile/layout.tsx");
  }
  return user;
}
