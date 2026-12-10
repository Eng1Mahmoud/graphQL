import { z } from "zod";
import { AppError } from "../errors/app-error.ts";

export function validateInput<T extends z.ZodType>(
  schema: T,
  input: unknown,
): z.output<T> {
  const result = schema.safeParse(input);

  if (result.success) {
    return result.data;
  }

  const { fieldErrors, formErrors } = z.flattenError(result.error);
  throw new AppError("BAD_USER_INPUT", "راجع البيانات المدخلة.", { fieldErrors, formErrors });
}
