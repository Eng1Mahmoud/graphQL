import { z } from "zod";

export const bookInputSchema = z.object({
  title: z.string().trim().min(2, "اسم الكتاب لازم يكون حرفين على الأقل."),
});
