import { OpenAI } from 'openai';

// Initialize OpenAI client
// In a real app, you'd use process.env.OPENAI_API_KEY
// For this demo, we'll simulate the response if no key is present to avoid crashing
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy-key',
  dangerouslyAllowBrowser: true // Note: usually we'd only run this server-side
});

export async function generateFileInsights(filename: string, codeContent: string) {
  if (!process.env.OPENAI_API_KEY) {
    // Mock response for demo purposes if no key is provided
    return {
      summary: `This file (${filename}) appears to be a key component of the application logic.`,
      complexityScore: Math.floor(Math.random() * 10) + 1,
      suggestions: [
        "Consider breaking down large functions into smaller utilities.",
        "Add more comments to explain complex logic blocks.",
        "Ensure all types are explicitly defined for better type safety."
      ]
    };
  }

  try {
    const prompt = `
      Analyze the following code file: ${filename}
      
      Code content:
      ${codeContent.substring(0, 3000)} // Truncate to avoid token limits for demo
      
      Provide a JSON response with:
      1. A brief summary of what the code does.
      2. A complexity score from 1-10.
      3. Three specific refactoring or improvement suggestions.
      
      Format: { "summary": "...", "complexityScore": 5, "suggestions": ["...", "...", "..."] }
    `;

    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-3.5-turbo",
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0].message.content;
    return JSON.parse(content || '{}');
  } catch (error) {
    console.error("AI Generation failed:", error);
    return {
      summary: "Failed to generate AI insights.",
      complexityScore: 0,
      suggestions: ["Check API key configuration.", "Try again later."]
    };
  }
}
