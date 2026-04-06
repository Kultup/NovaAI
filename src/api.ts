const OLLAMA_URL = '/api/chat';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  images?: string[]; // Base64 strings
}

export const checkOllamaStatus = async () => {
  try {
    const response = await fetch('/api/version');
    return response.ok;
  } catch {
    return false;
  }
};

export const sendMessageToOllama = async (messages: Message[]) => {
  const lastMessage = messages[messages.length - 1];
  const hasImage = lastMessage.images && lastMessage.images.length > 0;
  const model = hasImage ? 'llava-phi3:latest' : 'phi3:3.8b';

  // System prompt to enforce language matching
  const systemMessage: Message = {
    role: 'system',
    content: 'You are a helpful AI assistant. IMPORTANT: Always respond in the same language as the user\'s last message. If the user speaks Ukrainian, you must answer in Ukrainian. If Russian, then Russian. If English, then English. Do not use any other language.'
  };

  const finalMessages = [systemMessage, ...messages];

  // Ollama expects raw base64, so we must strip the data URL prefix (e.g., "data:image/png;base64,")
  const processedMessages = finalMessages.map(msg => ({
    ...msg,
    images: msg.images?.map(img => img.split(',')[1] || img)
  }));

  try {
    const response = await fetch(OLLAMA_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: processedMessages,
        stream: false, // For simplicity initially, can move to streaming later
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Помилка API: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    return data.message.content;
  } catch (error) {
    console.error('Ollama API Error:', error);
    throw error;
  }
};
