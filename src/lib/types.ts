export interface UserProfile {
  name: string;
}

export interface Recipe {
  id: string;
  name: string;
  prepTime: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  starred: boolean;
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface GenerateRequest {
  fridgeIngredients: string[];
  pantryItems: string[];
  preferences: string;
}

export interface GenerateResponse {
  recipes: Recipe[];
}

export interface ChatRequest {
  message: string;
  recipes: Recipe[];
  history: ChatMessage[];
}

export interface ChatResponse {
  reply: string;
}
