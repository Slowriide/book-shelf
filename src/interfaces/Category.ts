export type Category =
  | "fantasy"
  | "sci-fi"
  | "drama"
  | "police"
  | "self-help"
  | "horror"
  | "child"
  | "adventure"
  | "other";

export const categoryLabels: Record<Category, string> = {
  fantasy: "Fantasy",
  "sci-fi": "sci-fi",
  drama: "drama",
  police: "police",
  "self-help": "self-help",
  horror: "horror",
  child: "child",
  adventure: "adventure",
  other: "other",
};
