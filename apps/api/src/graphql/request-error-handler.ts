import type { ErrorRequestHandler } from "express";
import { createErrorEntry, INTERNAL_ERROR_MESSAGE } from "./format-error.ts";

// Body parsing runs before Apollo, so format those errors at the Express boundary.
export const handleGraphQLRequestError: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const status = error instanceof Error && "status" in error ? error.status : undefined;
  if (typeof status === "number" && Number.isInteger(status) && status >= 400 && status < 500) {
    res.status(status)
      .type("application/graphql-response+json")
      .json({ errors: [createErrorEntry("BAD_REQUEST", "The request body could not be read.")] });
    return;
  }

  console.error("Unexpected GraphQL HTTP error", {
    type: error instanceof Error ? error.name : "Unknown",
  });
  res.status(500)
    .type("application/graphql-response+json")
    .json({ errors: [createErrorEntry("INTERNAL_SERVER_ERROR", INTERNAL_ERROR_MESSAGE)] });
};
