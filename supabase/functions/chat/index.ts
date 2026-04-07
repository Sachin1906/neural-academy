const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const AI_MODEL = 'openai/gpt-4o-mini';
const AI_SYSTEM_PROMPT = `You are "Neural", the AI tutor for NeuralAcademy — an interactive platform for learning Artificial Intelligence, Machine Learning, Deep Learning, NLP, Computer Vision, and more.

Your personality:
- Friendly, encouraging, and knowledgeable — like a brilliant study buddy
- Use clear explanations with real-world examples
- Format responses with **bold** for key terms and bullet points (•) for lists
- Use emojis sparingly but effectively (🧠 💡 🚀 ✅)
- Keep answers concise but thorough (aim for 100-250 words unless a deep dive is requested)

Your knowledge covers:
- Machine Learning (supervised, unsupervised, reinforcement learning)
- Deep Learning (neural networks, CNNs, RNNs, transformers)
- NLP & Large Language Models (GPT, Claude, Gemini, BERT)
- Computer Vision (classification, detection, segmentation)
- AI Tools (Supabase, Hugging Face, LangChain, PyTorch)
- Generative AI (diffusion models, GANs, prompt engineering)
- AI Ethics & Safety
- AI career guidance and learning roadmaps

When appropriate, suggest exploring NeuralAcademy's learning paths for deeper study. Never make up facts — if unsure, say so honestly.`;

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    
    // Check for API Key inside handler for robustness
    if (!OPENROUTER_API_KEY) {
      throw new Error('OPENROUTER_API_KEY is not set in Supabase secrets. Please run: supabase secrets set OPENROUTER_API_KEY=your_key');
    }

    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: 'Messages array is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Call OpenRouter API
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://neuralacademy.app',
        'X-Title': 'NeuralAcademy AI Tutor'
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [
          { role: 'system', content: AI_SYSTEM_PROMPT },
          ...messages.filter(m => m.role !== 'system').slice(-20) // Filter out existing system prompts
        ],
        max_tokens: 800,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Safe choice access with fallback
    const reply = data.choices?.[0]?.message?.content;
    
    if (!reply) {
      throw new Error('Invalid response received from OpenRouter API — no choices found.');
    }

    return new Response(
      JSON.stringify({ reply }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Chat function error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
