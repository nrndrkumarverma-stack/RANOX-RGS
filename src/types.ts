export interface CheatCode {
  code: string;
  name: string;
  category?: string;
}

export interface Game {
  id: string;
  name: string;
  presents: string;
  size: string;
  version: string;
  android: string;
  launched: string;
  lastUpdated: string;
  safe: boolean;
  about: string;
  playstoreUrl?: string;
  downloadUrl?: string;
  features?: string[];
  cheatCodes?: CheatCode[];
  hasSubpage: boolean;
  category: "Sports" | "Simulation" | "Action" | "Puzzles" | "Adventure";
  image?: string;
  isComingSoon?: boolean;
}

export interface UpdateItem {
  id: string;
  title: string;
  presenter: string;
  version: string;
  size: string;
  lastUpdate: string;
  supports: string;
  about: string;
  features: string[];
  downloadUrl: string;
}

export interface FAQItem {
  question: string;
  answer: string[];
}
