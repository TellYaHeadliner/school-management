"use client";

import { useRouter } from "next/navigation";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { routes } from "@/config/routes";

import { setAuthSession } from "@/stores/auth.store";

import { googleSignIn } from "@/features/auth/api/google-sign-in.api";
import { authKeys } from "@/features/auth/api/query-keys";
import { type GoogleSignInValues } from "@/features/auth/schemas/auth.schema";

export const useGoogleSignIn = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: GoogleSignInValues) => googleSignIn(payload),
    onSuccess: async (session) => {
      setAuthSession(session);
      await queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      router.push(routes.dashboard.me);
    }
  });
};
