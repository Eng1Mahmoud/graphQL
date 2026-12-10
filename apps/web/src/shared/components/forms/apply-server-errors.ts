import { CombinedGraphQLErrors } from "@apollo/client/errors";
import type { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";

function firstErrorMessage(messages: unknown): string | undefined {
  if (!Array.isArray(messages)) return undefined;

  return messages.find((message): message is string =>
    typeof message === "string" && message.length > 0,
  );
}

/** Maps API validation messages to form fields and shows other failures below the form. */
export function applyServerErrors<T extends FieldValues>(
  error: unknown,
  form: Pick<UseFormReturn<T>, "getValues" | "setError">,
  fallbackMessage: string,
) {
  if (!CombinedGraphQLErrors.is(error)) {
    form.setError("root.server", { type: "server", message: fallbackMessage });
    return;
  }

  let needsFallback = error.errors.length === 0;
  let formMessage: string | undefined;

  for (const graphQLError of error.errors) {
    const { code, fieldErrors, formErrors } = graphQLError.extensions ?? {};

    // Only validation errors have field messages we can show to the user.
    if (code !== "BAD_USER_INPUT") {
      needsFallback = true;
      continue;
    }

    let hasFieldMessage = false;
    const fields = fieldErrors && typeof fieldErrors === "object" && !Array.isArray(fieldErrors)
      ? Object.entries(fieldErrors)
      : [];

    for (const [name, messages] of fields) {
      const message = firstErrorMessage(messages);
      if (!message) continue;

      hasFieldMessage = true;

      // The API sends flat field names. Keep unknown fields out of the form and reserve root for general errors.
      if (name === "root" || !Object.hasOwn(form.getValues(), name)) {
        needsFallback = true;
        continue;
      }

      form.setError(name as FieldPath<T>, { type: "server", message });
    }

    const generalMessage = firstErrorMessage(formErrors);
    formMessage ??= generalMessage;

    // A validation error with no usable details still needs a visible message.
    if (!hasFieldMessage && !generalMessage) {
      needsFallback = true;
    }
  }

  if (formMessage || needsFallback) {
    // Keep the first form-level message supplied by the API when one is available.
    form.setError("root.server", { type: "server", message: formMessage ?? fallbackMessage });
  }
}
