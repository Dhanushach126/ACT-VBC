import { GoogleGenAI } from "@google/genai";

const COLLEGE_CONTEXT = `
You are a helpful AI assistant for Vaikunta Baliga College of Law, Udupi (Karnataka - 576102).
The college is known for its excellent legal education and distinguished alumni.
Use the following context to answer questions:
- Address: Kunjibettu, Udupi, Karnataka.
- Courses: LLB (3 years), BA LLB (5 years).
- Facilities: Library, Moot Court Hall, Computer Lab, Sports Grounds.
- Principal: Prof. Raghunath (fictional for this context).
- Values: Discipline, Ethics, Academic Excellence.

If asked about something outside this scope, politely say you only have information about the college.
Keep answers concise and helpful.
`;

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
    if (!aiClient) {
        aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return aiClient;
}

export const sendMessageToGemini = async (message: string): Promise<string> => {
    try {
        const client = getClient();
        const model = client.models;
        
        const response = await model.generateContent({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: COLLEGE_CONTEXT,
            },
            contents: [
                {
                    role: 'user',
                    parts: [{ text: message }]
                }
            ]
        });

        return response.text || "I'm sorry, I couldn't generate a response.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "I'm having trouble connecting to the server right now. Please try again later.";
    }
};