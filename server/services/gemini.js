import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Gemini AI Service
 * Provides AI-powered lead analysis, email generation, and proposal creation
 */

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

/**
 * Generate personalized email using Gemini AI
 * @param {Object} lead - Lead information
 * @param {Object} config - Campaign configuration
 * @returns {Promise<Object>} Generated email
 */
export async function generateEmail(lead, config) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY not configured");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
You are an expert B2B sales copywriter. Generate a personalized cold email.

Lead Information:
- Company: ${lead.company}
- Contact: ${lead.contact}
- Role: ${lead.role}
- Industry: ${lead.industry}
- Region: ${lead.region}
- Buying Signals: ${lead.signals.join(", ")}

Campaign Objective:
${config.objective}

Requirements:
1. Keep it under 100 words
2. Use the contact's first name
3. Reference at least 2 buying signals
4. Include a clear call-to-action
5. Professional but conversational tone
6. Focus on value, not features

Generate ONLY the email body (no subject line).
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const body = response.text();

  return {
    company: lead.company,
    to: `${lead.contact} <${lead.email}>`,
    subject: `${lead.company}: AI-assisted pipeline growth pilot`,
    body: body.trim(),
  };
}

/**
 * Generate customized proposal using Gemini AI
 * @param {Object} lead - Lead information
 * @param {Object} config - Campaign configuration
 * @returns {Promise<Object>} Generated proposal
 */
export async function generateProposal(lead, config) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY not configured");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
You are a B2B sales strategist. Create a proposal outline for a 30-day pilot program.

Lead Information:
- Company: ${lead.company}
- Industry: ${lead.industry}
- Buying Signals: ${lead.signals.join(", ")}

Campaign Objective:
${config.objective}

Generate a proposal with:
1. Title (company-specific)
2. 4 key points covering:
   - Focus/objective
   - Lead angle (based on signals)
   - Pilot deliverables
   - Success metrics

Format as JSON:
{
  "title": "...",
  "points": ["...", "...", "...", "..."]
}
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  try {
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
  }

  // Fallback to template-based
  return {
    title: `${lead.company}: 30-day AI marketing pilot`,
    points: [
      `Focus: ${config.objective}`,
      `Lead angle: ${lead.signals.join(", ")}.`,
      "Pilot: enrich existing contacts, score top accounts, draft personalized emails, and prepare proposal angles for sales review.",
      "Success metric: approved target list, reply rate, booked meetings, and sales team time saved.",
    ],
  };
}

/**
 * Analyze lead and generate insights using Gemini AI
 * @param {Object} lead - Lead information
 * @returns {Promise<Object>} Lead insights
 */
export async function analyzeLeadInsights(lead) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY not configured");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
Analyze this B2B lead and provide insights:

Company: ${lead.company}
Industry: ${lead.industry}
Region: ${lead.region}
Size: ${lead.size}
Buying Signals: ${lead.signals.join(", ")}

Provide:
1. Key pain points (2-3)
2. Recommended approach (1 sentence)
3. Best time to reach out
4. Potential objections (2)

Format as JSON:
{
  "painPoints": ["...", "..."],
  "approach": "...",
  "timing": "...",
  "objections": ["...", "..."]
}
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
  }

  return null;
}

/**
 * Generate market opportunities using Gemini AI
 * @param {string} industry - Target industry
 * @param {string} region - Target region
 * @returns {Promise<Array>} Market opportunities
 */
export async function generateMarketOpportunities(industry, region) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY not configured");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
Identify 3 specific market opportunities for AI marketing automation in:
- Industry: ${industry}
- Region: ${region}

For each opportunity, provide:
1. Market segment name
2. Specific use case (1 sentence)

Format as JSON array:
[
  ["Segment Name", "Use case description"],
  ["Segment Name", "Use case description"],
  ["Segment Name", "Use case description"]
]
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
  }

  return [];
}

/**
 * Check if Gemini API is configured
 * @returns {boolean} True if API key is set
 */
export function isGeminiConfigured() {
  return !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "your_gemini_api_key_here";
}
