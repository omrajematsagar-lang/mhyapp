import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function createChatCompletion(messages: { role: string; content: string }[]) {
  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages,
    temperature: 0.7,
    max_tokens: 900,
    top_p: 0.95
  });

  return response.choices?.[0]?.message?.content || 'Sorry, Nova was unable to generate a response.';
}
