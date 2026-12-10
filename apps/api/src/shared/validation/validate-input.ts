import { GraphQLError } from "graphql";
import { z } from "zod";

export function validateInput<T extends z.ZodType>(
  schema: T,
  input: unknown,
  message = "Invalid input.",
): z.output<T> {
  const result = schema.safeParse(input);

  if (result.success) {
    return result.data;
  }

  const { fieldErrors, formErrors } = z.flattenError(result.error);
  throw new GraphQLError(message, {
    extensions: { code: "BAD_USER_INPUT", fieldErrors, formErrors },
  });
}
