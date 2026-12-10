import type { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";
import { getApiErrors } from "../../../lib/api-error";

function firstMessage(messages: unknown): string | undefined {
  if (!Array.isArray(messages)) return;
  return messages.find((message): message is string => typeof message === "string" && message.trim() !== "");
}

/** Maps API validation messages to form fields and shows other failures below the form. */
export function applyServerErrors<T extends FieldValues>(
  error: unknown,
  form: Pick<UseFormReturn<T>, "getValues" | "setError">,
  fallbackMessage: string,
) {
  const values = form.getValues();
  let formMessage: string | undefined;

  for (const { message, extensions } of getApiErrors(error, fallbackMessage)) {
    const { fieldErrors, formErrors } = extensions ?? {};
    formMessage ??= firstMessage(formErrors);

    let hasFieldError = false;
    if (fieldErrors && typeof fieldErrors === "object" && !Array.isArray(fieldErrors)) {
      for (const [name, messages] of Object.entries(fieldErrors)) {
        const fieldMessage = firstMessage(messages);
        if (!fieldMessage) continue;

        // Match the API's field name to an input in this form.
        if (Object.hasOwn(values, name) && name !== "root" && !name.startsWith("root.")) {
          form.setError(name as FieldPath<T>, { type: "server", message: fieldMessage });
          hasFieldError = true;
        } else {
          formMessage ??= fieldMessage;
        }
      }
    }

    if (!hasFieldError) formMessage ??= message;
  }

  if (formMessage) {
    form.setError("root.server", { type: "server", message: formMessage });
  }
}
