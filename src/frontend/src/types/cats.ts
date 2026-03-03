export type Personality =
  | "Friendly"
  | "Shy"
  | "Playful"
  | "Grumpy"
  | "Cuddly"
  | "Aloof"
  | "Feisty"
  | "Chill";

export const PERSONALITIES: Personality[] = [
  "Friendly",
  "Shy",
  "Playful",
  "Grumpy",
  "Cuddly",
  "Aloof",
  "Feisty",
  "Chill",
];

export type CatEntry = {
  id: string;
  name: string;
  location: string;
  date: string; // ISO date string (YYYY-MM-DD)
  personality: Personality;
  notes: string;
  createdAt: number; // Date.now()
};

export const PERSONALITY_BADGE_CLASS: Record<Personality, string> = {
  Friendly: "badge-friendly",
  Shy: "badge-shy",
  Playful: "badge-playful",
  Grumpy: "badge-grumpy",
  Cuddly: "badge-cuddly",
  Aloof: "badge-aloof",
  Feisty: "badge-feisty",
  Chill: "badge-chill",
};

export const PERSONALITY_EMOJI: Record<Personality, string> = {
  Friendly: "😸",
  Shy: "🙈",
  Playful: "🐾",
  Grumpy: "😾",
  Cuddly: "🥰",
  Aloof: "😼",
  Feisty: "😤",
  Chill: "😺",
};

export const PERSONALITY_CARD_ACCENT: Record<Personality, string> = {
  Friendly: "card-accent-friendly",
  Shy: "card-accent-shy",
  Playful: "card-accent-playful",
  Grumpy: "card-accent-grumpy",
  Cuddly: "card-accent-cuddly",
  Aloof: "card-accent-aloof",
  Feisty: "card-accent-feisty",
  Chill: "card-accent-chill",
};
