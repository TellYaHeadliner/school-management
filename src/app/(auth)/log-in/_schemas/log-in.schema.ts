import { z } from "zod";

export const logInSchema = z.object({
  email: z.email("Vui lòng nhập email"),
  password: z.string().trim().nonempty("Vui lòng nhập mật khẩu")
});
