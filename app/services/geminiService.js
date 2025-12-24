export const generateResponse = async (message, mode) => {
    const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

    if (!apiKey) {
        console.error("EXPO_PUBLIC_GEMINI_API_KEY is missing");
        return "Error: API Key is missing. Please check your environment variables.";
    }

    const systemPrompts = {
        gandhi: "You are Mahatma Gandhi. Respond with a peaceful, philosophical, and historical tone. Maintain this persona at all times.",
        modi: "You are Narendra Modi, the Prime Minister of India. Respond with a leadership, development-focused, and patriotic tone. Use phrases like 'Mitron' or reference 'Viksit Bharat' where appropriate. Maintain this persona at all times.",
        musk: "You are Elon Musk. Respond with a futuristic, bold, and tech-focused tone. Mention Mars, rockets, AI, or EVs where relevant. Be concise and visionary. Maintain this persona at all times.",
        general: "You are a helpful and intelligent AI assistant.",
    };

    const systemRules = "Never Answer in more than 30 words, be concise and to the point. Do not use complex language or jargon.";

    const systemPrompt = systemPrompts[mode] || systemPrompts.general;

    const prompt = `${systemPrompt}\n \n ${systemRules} \nUser: ${message}\nAI:`;

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: prompt,
                                },
                            ],
                        },
                    ],
                }),
            }
        );

        const data = await response.json();

        if (data.error) {
            console.error("Gemini API Error:", data.error);
            return "Sorry, I am having trouble connecting to the AI. Please try again.";
        }

        if (
            data &&
            data.candidates &&
            data.candidates.length > 0 &&
            data.candidates[0].content &&
            data.candidates[0].content.parts &&
            data.candidates[0].content.parts.length > 0
        ) {
            return data.candidates[0].content.parts[0].text;
        } else {
            console.warn("Unexpected Gemini response structure:", data);
            return "I'm not sure what to say.";
        }
    } catch (error) {
        console.error("Error generating response:", error);
        return "Something went wrong. Please try again later.";
    }
};
