import Anthropic from '@anthropic-ai/sdk';
import { buildChatSystemPrompt } from '@/lib/prompts';
import { ChatRequest } from '@/lib/types';

const anthropic = new Anthropic();

export async function POST(request: Request) {
  try {
    const body: ChatRequest = await request.json();

    if (!body.message) {
      return Response.json({ error: 'Message is required' }, { status: 400 });
    }

    const recipesSummary = body.recipes
      .map(r => `- ${r.name} (${r.prepTime}): ${r.ingredients.join(', ')}`)
      .join('\n');

    const messages = [
      ...body.history
        .filter(m => m.content)
        .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content })),
      { role: 'user' as const, content: body.message },
    ];

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: buildChatSystemPrompt(recipesSummary),
      messages,
    });

    const reply = message.content[0].type === 'text' ? message.content[0].text : '';

    return Response.json({ reply });
  } catch (error) {
    console.error('Chat error:', error);
    return Response.json(
      { error: 'Failed to get response. Please try again.' },
      { status: 500 }
    );
  }
}
