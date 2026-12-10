import { z } from "zod";

export const bookFormSchema = z.object({
  title: z.string().trim().min(1, "اكتب اسم الكتاب."),
});

export type BookFormValues = z.infer<typeof bookFormSchema>;
