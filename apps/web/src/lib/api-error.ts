import { CombinedGraphQLErrors } from "@apollo/client/errors";
import type { GraphQLFormattedError } from "graphql";

export function getApiErrors(error: unknown, fallbackMessage: string): readonly GraphQLFormattedError[] {
  if (CombinedGraphQLErrors.is(error) && error.errors.length > 0) {
    return error.errors;
  }

  // A failed connection or an invalid response may have no GraphQL error to display.
  return [{ message: fallbackMessage }];
}

export function getApiErrorMessage(error: unknown, fallbackMessage: string): string {
  return getApiErrors(error, fallbackMessage)[0]?.message ?? fallbackMessage;
}
