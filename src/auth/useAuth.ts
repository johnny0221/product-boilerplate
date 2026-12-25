"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useLocale } from "next-intl";
import { signIn, signOut } from "./actions";
import type { AuthUser } from "./types";

export function useAuth() {
  const locale = useLocale();
  const client = useQueryClient();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: async ({ signal }) => {
      const response = await axios.get<AuthUser>("/api/me", {
        signal,
        validateStatus: (status) => status === 200 || status === 401,
      });
      return response.status === 401 ? null : response.data;
    },
    retry: false,
  });

  const user = isError ? null : (data ?? null);
  return {
    user,
    isAuthenticated: user !== null,
    isLoading,
    isError,
    refetch,
    signIn: () => signIn(locale),
    signOut: () => {
      // Don't retain the previous user's private queries across a session change.
      client.clear();
      return signOut();
    },
  };
}
