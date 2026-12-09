import { post } from "@/lib/api";

import {
  GoogleSignInSchema,
  SignInResponseSchema,
  type GoogleSignInValues
} from "@/features/auth/schemas/auth.schema";

export const googleSignIn = async (payload: GoogleSignInValues) => {
  const body = GoogleSignInSchema.parse(payload);
  const response = await post<unknown, GoogleSignInValues>("/v1/auth/google/login", body);

  return SignInResponseSchema.parse(response);
};
