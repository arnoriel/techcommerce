import axios from 'axios';

// Di Vite, gunakan import.meta.env bukan process.env
// Pastikan di file .env kamu, variabelnya diawali dengan VITE_
const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export const getAIResponse = async (userMessage: string, context: string) => {
  if (!OPENROUTER_API_KEY) {
    throw new Error('API Key tidak ditemukan! Pastikan sudah ada di .env dengan prefix VITE_');
  }

  const response = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model: 'arcee-ai/trinity-large-preview:free',
      messages: [
        { role: 'system', content: `You are a helpful e-commerce assistant. Use this product data: ${context}` },
        { role: 'user', content: userMessage }
      ],
    },
    {
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  );
  return response.data.choices[0].message.content;
};