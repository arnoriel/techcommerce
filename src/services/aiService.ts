import axios from 'axios';

// Memanggil API Key dari environment variable
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

export const getAIResponse = async (userMessage: string, context: string) => {
  // Tambahkan pengecekan agar tidak error jika key tidak ditemukan
  if (!OPENROUTER_API_KEY) {
    throw new Error('API Key tidak ditemukan di environment variable');
  }

  const response = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model: 'xiaomi/mimo-v2-flash:free',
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