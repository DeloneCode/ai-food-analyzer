import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeFoodImage } from "./openai";
import { analyzeImageSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // API endpoint for food image analysis
  app.post("/api/analyze", async (req: Request, res: Response) => {
    try {
      // Validate the request body using zod schema
      const result = analyzeImageSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          message: `Validation error: ${validationError.message}` 
        });
      }

      const { image } = result.data;
      
      // Call OpenAI to analyze the image
      const analysisResult = await analyzeFoodImage(image);
      
      // Return the analysis results
      return res.status(200).json(analysisResult);
    } catch (error) {
      console.error("Error in /api/analyze:", error);
      return res.status(500).json({ 
        message: error instanceof Error ? error.message : "An unknown error occurred" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
