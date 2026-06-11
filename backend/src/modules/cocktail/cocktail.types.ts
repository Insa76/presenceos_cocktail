export type CocktailExperience =
  | "refreshing"
  | "intense"
  | "sweet"
  | "elegant"
  | "adventurous";

export type CocktailBase =
  | "gin"
  | "rum"
  | "whisky"
  | "vodka"
  | "tequila"
  | "any";

export type CocktailStrength =
  | "light"
  | "medium"
  | "strong";

export interface CocktailProfileInput {
  primaryTag: string;
  secondaryTag: string;
}

export interface CocktailRecommendation {
  name: string;
  description: string;
  score: number;
}