import { z } from "zod";

export const bookInputSchema = z.object({
  title: z.string().trim().min(2, "Book title cannot be empty."),
});
