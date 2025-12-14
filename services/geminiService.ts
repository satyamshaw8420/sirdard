import { GoogleGenAI, Type } from "@google/genai";
import { TripPreferences, Itinerary } from "../types";

// NOTE: In a real production app, this key should be proxied via backend
// Using VITE_ prefix for Vite environment variables
const API_KEY = import.meta.env.VITE_API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateItinerary = async (prefs: TripPreferences): Promise<Itinerary> => {
  const modelId = "gemini-2.5-flash";
  
  const prompt = `
    Create a detailed travel itinerary for a trip starting from ${prefs.origin} to ${prefs.destination} 
    ${prefs.additionalDestinations.length > 0 ? `and visiting ${prefs.additionalDestinations.join(', ')}` : ''}.
    
    Trip Details:
    - Dates: ${prefs.startDate} to ${prefs.endDate} (${prefs.durationDays} days)
    - Budget Tier: ${prefs.budgetType} (Approx. Budget: ${prefs.budgetAmount} INR)
    - Traveler Type: ${prefs.travelerType}
    - Join "Strangers United" Group Tour: ${prefs.joinStrangerGroup ? 'Yes (Include group activities)' : 'No'}
    - Travelers: ${prefs.travelers.adults} Adults, ${prefs.travelers.children} Children, ${prefs.travelers.seniors} Seniors, ${prefs.travelers.infants} Infants.
    - Transport Preferences: ${prefs.transportModes.join(', ')}
    - Hire Guide: ${prefs.hireGuide ? 'Yes' : 'No'}
    - Interests: ${prefs.interests.join(', ')}

    Return a strictly structured JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tripName: { type: Type.STRING },
            destinationOverview: { type: Type.STRING },
            totalEstimatedCost: { type: Type.NUMBER },
            currency: { type: Type.STRING },
            packingList: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            dailyItinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  theme: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        activity: { type: Type.STRING },
                        description: { type: Type.STRING },
                        location: { type: Type.STRING },
                        estimatedCost: { type: Type.NUMBER },
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      // Clean potential markdown code blocks
      const cleanText = response.text.replace(/```json|```/g, '').trim();
      return JSON.parse(cleanText) as Itinerary;
    }
    throw new Error("No response text generated");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const getDestinationDetails = async (destination: string) => {
  const modelId = "gemini-2.5-flash";
  // Using grounding to get real, up-to-date facts
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Provide a comprehensive travel guide summary for ${destination}. Include: Best time to visit, hidden gems, local festivals, and must-try food.`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });
    
    // Return the text directly (Markdown) + any grounding metadata if needed
    return {
      text: response.text || "No details available.",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Gemini Destination Error:", error);
    throw error;
  }
};