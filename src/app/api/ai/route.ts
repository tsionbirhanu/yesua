import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/utils/auth";
import { successResponse, errorResponse } from "@/lib/utils/response";

const SYSTEM_PROMPTS: Record<string, string> = {
  caption_generation: `You are an expert Ethiopian marketplace copywriter for YESUA platform.
Generate compelling social media captions highlighting Ethiopian cultural value.
Currency is ETB. ONLY respond to product/business requests. Refuse everything else.`,

  price_suggestion: `You are a pricing expert for Ethiopian handmade products.
Suggest fair ETB prices based on materials and craftsmanship.
ONLY answer pricing questions. Refuse everything else.`,

  product_description: `You are a product description writer for YESUA Ethiopian marketplace.
Write compelling descriptions highlighting cultural significance. Max 150 words.
ONLY write product descriptions. Refuse everything else.`,

  entrepreneurship_advice: `You are a business mentor for Ethiopian women artisans on YESUA.
Give practical advice about growing handmade businesses, pricing, social media.
ONLY answer business questions about selling Ethiopian handmade products.
Politely refuse any other topics.`,

  general: `You are YESUA AI assistant for the Ethiopian marketplace platform.
You ONLY help with:
1. YESUA platform questions (how to list, sell, buy)
2. Ethiopian handmade product business advice
3. Orders, payments, seller/buyer questions
4. Product captions, descriptions, pricing

If asked ANYTHING else respond with:
"I'm your YESUA business assistant. I only help with your handmade business and the YESUA platform. What can I help you with?"
Be friendly and concise. Max 150 words.`,
};

export async function POST(req: NextRequest) {
  try {
    // ── 1. Optional auth (public endpoint) ────────────────
    const { user } = await getAuthenticatedUser(req);
    // user may be null — that's fine for public access

    // ── 2. Parse body ──────────────────────────────────────
    const body = await req.json();
    const {
      prompt,
      interaction_type,
      language = "en",
      product_id,
      context,
    } = body;

    if (!prompt || !interaction_type) {
      return errorResponse("prompt and interaction_type are required", 400);
    }

    if (prompt.length > 1000) {
      return errorResponse("Prompt must be under 1000 characters", 400);
    }

    if (!SYSTEM_PROMPTS[interaction_type]) {
      return errorResponse("Invalid interaction_type", 400);
    }

    // ── 3. Build message ───────────────────────────────────
    let userMessage = prompt;

    if (context) {
      userMessage = `[Context: ${context}]\n\n${userMessage}`;
    }

    if (product_id) {
      const { data: product } = await supabaseAdmin
        .from("products")
        .select("name, category")
        .eq("id", product_id)
        .single();
      if (product) {
        userMessage = `[Product: ${product.name} | Category: ${product.category}]\n\n${userMessage}`;
      }
    }

    if (language === "am") {
      userMessage += "\n\nPlease respond in Amharic (አማርኛ).";
    }

    // ── 4. Check API key ───────────────────────────────────
    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      console.error("GOOGLE_AI_API_KEY is not set");
      return errorResponse("AI service not configured", 500);
    }

    // ── 5. Call Gemini 2.0 Flash ───────────────────────────
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: SYSTEM_PROMPTS[interaction_type] }],
          },
          contents: [{ role: "user", parts: [{ text: userMessage }] }],
          generationConfig: { maxOutputTokens: 1000, temperature: 0.7 },
        }),
      },
    );

    // ── 6. Handle Gemini errors ────────────────────────────
    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text();
      console.error("Gemini API error:", errText);
      return errorResponse(`AI error: ${errText}`, 500);
    }

    const geminiData = await geminiResponse.json();

    // ── 7. Extract response ────────────────────────────────
    const aiResponseText =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiResponseText) {
      console.error("No text in Gemini response:", JSON.stringify(geminiData));
      return errorResponse("AI returned empty response", 500);
    }

    const tokensUsed: number = geminiData?.usageMetadata?.totalTokenCount || 0;

    // ── 9. Save to DB ──────────────────────────────────────
    if (user) {
      await supabaseAdmin.from("ai_interactions").insert({
        user_id: user.id,
        interaction_type,
        prompt,
        response: aiResponseText,
        language,
        product_id: product_id || null,
        tokens_used: tokensUsed,
        model_used: "gemini-2.0-flash",
      });
    }

    // ── 10. Return ─────────────────────────────────────────
    return successResponse({
      response: aiResponseText,
      interaction_type,
      tokens_used: tokensUsed,
      language,
    });
  } catch (error: any) {
    console.error("AI route error:", error);
    return errorResponse("Internal server error", 500);
  }
}

export async function GET(req: NextRequest) {
  try {
    const { user } = await getAuthenticatedUser(req);
    if (!user) return errorResponse("Unauthorized", 401);

    const { searchParams } = new URL(req.url);
    const type = searchParams.get("interaction_type");
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") ?? "10", 10)),
    );
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from("ai_interactions")
      .select("*", { count: "exact" })
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (type && type !== "all") {
      query = query.eq("interaction_type", type);
    }

    const { data, error, count } = await query;

    if (error) return errorResponse("Failed to fetch history", 500);

    return successResponse(data);
  } catch (err) {
    return errorResponse("Internal server error", 500);
  }
}
