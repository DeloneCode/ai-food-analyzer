import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || "sk-dummy" 
});

export interface FoodAnalysisResult {
  primaryItem: string;
  toppings: string[];
  garnishes: string[];
}

export async function analyzeFoodImage(base64Image: string): Promise<FoodAnalysisResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a specialized food ingredient analyzer. When given an image of food, 
          identify and categorize the components as follows:
          1. Primary item - The main dish or food item
          2. Toppings - Ingredients placed on or mixed into the primary item
          3. Garnishes - Decorative or flavor-enhancing elements
          
          Respond ONLY with a JSON object with the following structure:
          {
            "primaryItem": "string describing the main food item",
            "toppings": ["array", "of", "toppings"],
            "garnishes": ["array", "of", "garnishes"]
          }
          
          If you cannot identify something, use an empty array [] for the respective category.
          Be precise and specific with your identification. If you're uncertain about an item's category, 
          make your best judgment based on culinary standards.`
        },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 500,
    });

    const content = response.choices[0].message.content;
    // If content is null or undefined, use empty object
    const result = JSON.parse(content ?? '{}') as FoodAnalysisResult;
    
    return {
      primaryItem: result.primaryItem || "Unknown food item",
      toppings: Array.isArray(result.toppings) ? result.toppings : [],
      garnishes: Array.isArray(result.garnishes) ? result.garnishes : []
    };
  } catch (error: any) {
    console.error("Error analyzing food image:", error);
    
    // Check if it's a quota error
    if (error?.error?.type === 'insufficient_quota' || error?.type === 'insufficient_quota') {
      throw new Error("OpenAI API quota exceeded. Please check your billing details or try again later.");
    } else {
      throw new Error("Failed to analyze the food image. Please try again.");
    }
  }
}
