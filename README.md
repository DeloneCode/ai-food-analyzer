# AI Food Ingredient Analyzer

## Overview

This web application identifies food ingredients from uploaded images using OpenAI's Vision API. The app allows users to upload a photo of food and get a detailed analysis of:

- The primary food item
- Toppings used in the dish
- Garnishes and decorative elements

## Features

- **Image Upload**: Drag-and-drop or file browser upload interface
- **Image Preview**: Review your image before analysis
- **AI Analysis**: Powered by OpenAI's GPT-4o Vision model
- **Structured Results**: Clear categorization of food components
- **Error Handling**: Informative error messages with helpful links for API issues

## Technologies Used

- **Frontend**: React, Shadcn UI, TailwindCSS
- **Backend**: Express.js, Node.js
- **AI Integration**: OpenAI GPT-4o
- **Build Tools**: Vite, TypeScript

## Setup & Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/ai-food-analyzer.git
   cd ai-food-analyzer
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment variables:
   - Create a `.env` file at the project root
   - Add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_api_key_here
     ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5000`

## Usage

1. Upload a food image by dragging and dropping or using the file browser
2. Preview your image and click "Analyze" to start the AI analysis
3. View the structured analysis results showing the primary food item, toppings, and garnishes
4. For a new analysis, click "Analyze Another Image"

## System Requirements

- OpenAI API key with access to the GPT-4o model
- Node.js 16 or higher
- Modern web browser (Chrome, Firefox, Safari, Edge)

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Shadcn UI](https://ui.shadcn.com/) components
- Powered by [OpenAI](https://openai.com/) GPT-4o Vision

---

*Note: This application requires an active OpenAI API key with sufficient quota for the GPT-4o model. Without proper API access, the analysis functionality will not work.*