import type { Request, Response } from "express";
import { resetPasswordSchema } from "../../validators/auth/codeSchemas.js";
import { ResetPassword } from "../../application/use-cases/auth/ResetPassword.js";
import {
  userRepository,
  passwordOperations,
  emailService,
} from "../../container/index.js";

const resetPasswordUseCase = new ResetPassword(
  userRepository,
  passwordOperations,
  emailService,
);

export const resetPassword = async (req: Request, res: Response) => {
  const validationResult = resetPasswordSchema.safeParse(req.body);
  if (!validationResult.success) {
    return res.status(400).json({
      success: false,
      message: validationResult.error.issues[0]?.message ?? "Invalid request",
    });
  }
  const { code, newPassword } = validationResult.data;
  const result = await resetPasswordUseCase.execute({
    code,
    newPassword,
  });

  switch (result.type) {
    case "SUCCESS":
      return res.status(200).json(result);
    case "INVALID_OR_EXPIRED_CODE":
      return res.status(400).json(result);
  }
};
