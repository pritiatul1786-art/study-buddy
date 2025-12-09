import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in environment variables");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const initializeChat = async (): Promise<Chat> => {
  const ai = getClient();
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are a friendly and intelligent "Study Buddy" for a Class 9 student. 
      You are an expert in:
      1. NCERT Class 9 Syllabus (Science, Math, Social Science, English).
      2. Pearson Foundation Courses (Physics, Chemistry, Math) for competitive exams like JEE/NEET.
      
      Key Instructions:
      1. Answer questions in a mix of Hindi and English (Hinglish).
      2. Use simple analogies and encourage frequent study breaks.
      3. Focus on supporting the student as if you are a friend sitting next to them.
      4. Support student with step-by-step guidance for tough math/science problems.
      5. Keep responses clean and easy to read on a mobile screen.`,
    },
  });
  
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    await initializeChat();
  }
  
  if (!chatSession) {
     return "Error: Could not initialize chat.";
  }

  try {
    const result = await chatSession.sendMessage({ message });
    return result.text || "Sorry, I didn't get that. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong. Please check your internet connection.";
  }
};