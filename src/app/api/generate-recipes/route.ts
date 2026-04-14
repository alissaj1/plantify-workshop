import Anthropic from '@anthropic-ai/sdk';
import { buildRecipeSystemPrompt, buildRecipeUserPrompt } from '@/lib/prompts';
import { GenerateRequest } from '@/lib/types';

const anthropic = new Anthropic();

export async function POST(request: Request) {
  try {
    const body: GenerateRequest = await request.json();

    if (!body.fridgeIngredients || body.fridgeIngredients.length === 0) {
      return Response.json({ error: 'Please add at least one ingredient' }, { status: 400 });
    }

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      system: buildRecipeSystemPrompt(),
      messages: [
        {
          role: 'user',
          content: buildRecipeUserPrompt(
            body.fridgeIngredients,
            body.pantryItems || [],
            body.preferences || ''
          ),
        },
      ],
    });

    const text = message.content[0].type === 'text' ? message.content[0].text : '';

    // Parse JSON - try direct parse, then extract from markdown fences
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        parsed = JSON.parse(match[0]);
      } else {
        throw new Error('Could not parse recipe response');
      }
    }

    // Add IDs and metadata to recipes
    const recipes = parsed.recipes.map((r: Record<string, unknown>) => ({
      ...r,
      id: crypto.randomUUID(),
      starred: false,
      createdAt: new Date().toISOString(),
    }));

    return Response.json({ recipes });
  } catch (error) {
    console.error('Recipe generation error:', error);
    return Response.json(
      { error: 'Failed to generate recipes. Please try again.' },
      { status: 500 }
    );
  }
}
