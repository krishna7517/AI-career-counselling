import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { UserProfile, Roadmap } from '../types';

const ai = new GoogleGenerativeAI((process.env as any).API_KEY || "");

const roadmapSchema: any = {
    type: SchemaType.OBJECT,
    properties: {
        title: {
            type: SchemaType.STRING,
            description: "A creative and motivating title for the learning roadmap."
        },
        total_estimated_hours: {
            type: SchemaType.NUMBER,
            description: "The total estimated hours to complete the entire roadmap."
        },
        steps: {
            type: SchemaType.ARRAY,
            description: "The sequence of steps in the learning roadmap.",
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    step: { type: SchemaType.NUMBER, description: "The step number, starting from 1." },
                    title: { type: SchemaType.STRING, description: "A concise title for this learning step." },
                    description: { type: SchemaType.STRING, description: "A detailed description of what to learn in this step. Use Markdown for formatting (e.g., **key concepts** or lists with *)." },
                    estimated_hours: { type: SchemaType.NUMBER, description: "Estimated hours to complete this specific step." },
                    resources: {
                        type: SchemaType.ARRAY,
                        description: "A list of high-quality, relevant learning resources.",
                        items: {
                            type: SchemaType.OBJECT,
                            properties: {
                                name: { type: SchemaType.STRING, description: "The name or title of the resource." },
                                url: { type: SchemaType.STRING, description: "The direct URL to the resource." },
                                type: { type: SchemaType.STRING, enum: ['video', 'article', 'book', 'course', 'documentation', 'other'], description: "The type of the resource." }
                            },
                            required: ["name", "url", "type"]
                        }
                    }
                },
                required: ["step", "title", "description", "estimated_hours", "resources"]
            }
        }
    },
    required: ["title", "total_estimated_hours", "steps"]
};

export const generateRoadmap = async (profile: UserProfile): Promise<Roadmap> => {
    const prompt = `
    Create a detailed, personalized learning roadmap for a user with the following profile:
    - Interests: ${profile.interests}
    - Current Skill Level: ${profile.skillLevel}
    - Long-term Goals: ${profile.goals}

    The roadmap should be structured, actionable, and include high-quality, real-world resources. Break down the learning path into logical steps, from fundamentals to advanced topics. For each step, provide a clear description using Markdown for emphasis, an estimated time commitment in hours, and a list of specific resources like articles, video tutorials, courses, and documentation. Ensure the generated roadmap is comprehensive and tailored to the user's goals.
    `;

    try {
        const model = ai.getGenerativeModel({ 
            model: "gemini-2.0-flash-exp",
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: roadmapSchema,
            }
        });

        const response = await model.generateContent(prompt);
        const jsonText = response.response.text().trim();
        const roadmapData = JSON.parse(jsonText);
        
        // Sort steps to be safe
        roadmapData.steps.sort((a: any, b: any) => a.step - b.step);

        return roadmapData as Roadmap;
    } catch (error) {
        console.error("Error generating roadmap:", error);
        throw new Error("Failed to generate the learning roadmap. Please check your API key and try again.");
    }
};

export const startChat = (roadmap: Roadmap, profile: UserProfile) => {
    const model = ai.getGenerativeModel({ 
        model: 'gemini-2.0-flash-exp',
        systemInstruction: "You are 'LearnMate', an expert AI coach. Your role is to discuss the provided learning roadmap with the user. Be helpful, encouraging, and provide concise, relevant answers based on the roadmap's context. Use Markdown for formatting, like **bolding** for emphasis and bullet points starting with * for lists. Do not generate new roadmaps in the chat.",
    });

    const chat = model.startChat({
        history: [
            {
                role: "user",
                parts: [{ text: `Here is my profile: Interests: ${profile.interests}, Skill Level: ${profile.skillLevel}, Goals: ${profile.goals}. And here is the roadmap you just generated for me: ${JSON.stringify(roadmap)}` }],
            },
            {
                role: "model",
                parts: [{ text: "Great! I have your profile and the roadmap we've created. How can I help you further? You can ask me to explain a concept, suggest alternative resources, or modify a step." }],
            },
        ],
    });

    return chat;
};