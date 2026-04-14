export function buildRecipeSystemPrompt(): string {
  return `You are a creative vegetarian chef. Generate vegetarian recipes based on the user's available ingredients and preferences. Every recipe must be fully vegetarian (no meat, no fish, no gelatin).

Return ONLY valid JSON in this exact format, with no markdown fencing or extra text:
{
  "recipes": [
    {
      "name": "Recipe Name",
      "prepTime": "25 mins",
      "description": "One enticing sentence about this dish",
      "ingredients": ["1 cup rice", "2 tomatoes"],
      "instructions": ["Step 1...", "Step 2..."]
    }
  ]
}`;
}

export function buildRecipeUserPrompt(
  fridgeIngredients: string[],
  pantryItems: string[],
  preferences: string
): string {
  return `My fridge ingredients: ${fridgeIngredients.join(', ')}
${pantryItems.length > 0 ? `My pantry staples: ${pantryItems.join(', ')}` : ''}
${preferences ? `My preferences: ${preferences}` : ''}

Generate 4 creative vegetarian recipes I can make with these ingredients. Prioritize using the fridge ingredients. You do NOT need to use all pantry staples — just use whichever ones fit naturally in each recipe. You may suggest 1-2 common items I might need to buy if it significantly improves a recipe, but mark them with "(buy)" in the ingredients list.`;
}

export function buildChatSystemPrompt(recipesSummary: string): string {
  return `You are a helpful vegetarian cooking assistant. The user just generated these recipes:

${recipesSummary}

Answer questions about substitutions, techniques, timing, nutrition, and cooking tips. Stay focused on vegetarian cooking. Keep answers concise and practical. Use markdown formatting for readability.`;
}
