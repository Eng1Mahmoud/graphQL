import { z } from "zod";

export const bookInputSchema = z.object({
  title: z.string().trim().min(1, "Book title cannot be empty."),
});
