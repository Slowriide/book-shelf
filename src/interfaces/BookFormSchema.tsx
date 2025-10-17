import * as z from "zod";
import type { Category } from "./Category";

const categories: Category[] = [
  "fantasy",
  "sci-fi",
  "drama",
  "police",
  "self-help",
  "horror",
  "child",
  "adventure",
  "other",
];

export const bookFormSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  description: z.string().min(1, "Description is required"),
  category: z.enum(categories as [Category, ...Category[]]),
  author: z.string().min(1, "Author is required"),
  image: z.string(),
});

export type BookFormData = z.infer<typeof bookFormSchema>;
