import { z } from "zod";
import { passwordSchema } from "./signupSchema.js";

// Codes must be plain 6-digit strings. Without this check a request could send
// an object, which Prisma would treat as a filter that matches other users.
export const codeSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Code must be 6 digits"),
});

export const resetPasswordSchema = codeSchema.extend({
  newPassword: passwordSchema,
});
