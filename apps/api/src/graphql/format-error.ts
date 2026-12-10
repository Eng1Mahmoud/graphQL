import {
  ApolloServerErrorCode,
  ApolloServerValidationErrorCode,
  unwrapResolverError,
} from "@apollo/server/errors";
import type { GraphQLFormattedError } from "graphql";
import { Prisma } from "../../generated/prisma/client.ts";
import { AppError, type ErrorDetails } from "../shared/errors/app-error.ts";

export const INTERNAL_ERROR_MESSAGE = "حدث خطأ في الخادم. حاول مرة أخرى.";

const apolloErrorCodes = new Set<string>([
  ...Object.values(ApolloServerErrorCode),
  ...Object.values(ApolloServerValidationErrorCode),
]);
apolloErrorCodes.delete(ApolloServerErrorCode.INTERNAL_SERVER_ERROR);

export function createErrorEntry(code: string, message: string, details: ErrorDetails = {}) {
  return {
    message,
    extensions: {
      code,
      fieldErrors: details.fieldErrors ?? {},
      formErrors: details.formErrors ?? [],
    },
  };
}

export function formatGraphQLError(formatted: GraphQLFormattedError, error: unknown): GraphQLFormattedError {
  const cause = unwrapResolverError(error);
  const { path, locations } = formatted;

  if (cause instanceof AppError) {
    return { path, locations, ...createErrorEntry(cause.code, cause.message, cause.details) };
  }

  const prismaCode = cause instanceof Prisma.PrismaClientKnownRequestError ? cause.code : undefined;
  if (prismaCode === "P2025") {
    return { path, locations, ...createErrorEntry("NOT_FOUND", "العنصر غير موجود. حدّث القائمة.") };
  }
  if (prismaCode === "P2002") {
    return { path, locations, ...createErrorEntry("CONFLICT", "فيه سجل موجود بالفعل بنفس البيانات.") };
  }

  const code = formatted.extensions?.code;
  if (typeof code === "string" && apolloErrorCodes.has(code)) {
    return { path, locations, ...createErrorEntry(code, formatted.message) };
  }

  // Log diagnostic metadata without including SQL, connection details, or input values.
  console.error("Unexpected GraphQL error", {
    path,
    type: cause instanceof Error ? cause.name : "Unknown",
    prismaCode,
  });
  return { path, locations, ...createErrorEntry("INTERNAL_SERVER_ERROR", INTERNAL_ERROR_MESSAGE) };
}
