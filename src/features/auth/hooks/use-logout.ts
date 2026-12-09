"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { AppError } from "@/lib/app-error";

import { clearAuthSessionAfterLogout } from "@/stores/auth.store";

import { logout } from "@/features/auth/api/logout.api";

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      clearAuthSessionAfterLogout();
      queryClient.clear();
    },
    onError: (error) => {
      if (error instanceof AppError && error.status === 401) {
        clearAuthSessionAfterLogout();
        queryClient.clear();
      }
    }
  });
};
