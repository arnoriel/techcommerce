import axios from 'axios';

const OPENROUTER_API_KEY = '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';

export const getAIResponse = async (userMessage: string, context: string) => {
  const response = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model: 'xiaomi/mimo-v2-flash:free', // Anda bisa ganti ke model premium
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