import React, { useState } from "react";
import {
  PlayCircle,
  Instagram,
  Facebook,
  Send,
  Twitter,
  RotateCcw,
  Copy,
  Check,
  Loader2,
  Sparkles,
} from "lucide-react";
import { useAI } from "@/hooks/useAI";
import { AIPlatformCaption } from "./AIPlatformCaption";
import { CaptionResult } from "@/types/ai";

interface AICaptionsTabProps {
  language: "en" | "am";
  initialPayload?: any;
  onClearPayload: () => void;
  token?: string | null;
}

export const AICaptionsTab: React.FC<AICaptionsTabProps> = ({
  language,
  initialPayload,
  onClearPayload,
  token,
}) => {
  const { callAI, isLoading } = useAI(token);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    platforms: [] as string[],
  });

  // Handle incoming payload
  React.useEffect(() => {
    if (initialPayload?.type === "caption_generation") {
      setFormData((prev) => ({
        ...prev,
        name: initialPayload.name || "",
        description: initialPayload.description || "",
        category: initialPayload.category || "",
      }));
      onClearPayload();
    }
  }, [initialPayload]);

  const [tones, setTones] = useState<Record<string, string>>({
    facebook: "Friendly & Warm",
    instagram: "Trendy & Aesthetic",
    telegram: "Direct & Clear",
    twitter: "Short & Punchy",
    tiktok: "Fun & Energetic",
  });

  const [result, setResult] = useState<CaptionResult | null>(null);

  const categories = [
    "Crochet",
    "Gabi",
    "Handmade Jewelry",
    "Traditional Pottery",
    "Traditional Dress - Women",
    "Traditional Dress - Men",
    "Handmade Bags",
    "Ethiopian Coffee Sets",
    "Woven Baskets",
    "Other Handmade",
  ];

  const toneOptions = {
    facebook: [
      "Friendly & Warm",
      "Professional",
      "Story-telling",
      "Promotional",
    ],
    instagram: [
      "Trendy & Aesthetic",
      "Inspirational",
      "Minimalist",
      "Hashtag-heavy",
    ],
    telegram: [
      "Direct & Clear",
      "Community Feel",
      "Announcement Style",
      "Casual",
    ],
    twitter: ["Short & Punchy", "Witty", "Informative", "Thread-style"],
    tiktok: ["Fun & Energetic", "Trendy", "Hook-style", "Behind-the-scenes"],
  };

  const togglePlatform = (p: string) => {
    setFormData((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(p)
        ? prev.platforms.filter((x) => x !== p)
        : [...prev.platforms, p],
    }));
  };

  const handleGenerate = async () => {
    if (!formData.name || formData.platforms.length === 0) return;

    try {
      const prompt = `Generate social media captions for my product:
    Product: ${formData.name}
    Description: ${formData.description}
    Category: ${formData.category}
    Price: ETB ${formData.price}

    Generate separate captions for these platforms and tones:
    ${formData.platforms.map((p) => `${p} - Tone: ${tones[p.toLowerCase()]}`).join("\n")}

    Format your response as JSON:
    {
      ${formData.platforms.map((p) => `"${p.toLowerCase()}": "caption text here"`).join(",\n")}
    }
    Only include the platforms I requested.
    Include relevant emojis. For Instagram add hashtags.
    Make captions feel authentic to Ethiopian handmade crafts.`;

      const response = await callAI({
        prompt,
        interaction_type: "caption_generation",
        language,
      });

      // Attempt to parse JSON
      try {
        const jsonStr =
          typeof response === "string"
            ? response
            : response.response || JSON.stringify(response);
        const match = jsonStr.match(/\{[\s\S]*\}/);
        if (match) {
          setResult(JSON.parse(match[0]));
        } else {
          setResult({ facebook: jsonStr });
        }
      } catch (e) {
        setResult({ facebook: response.response || response });
      }
    } catch (err) {}
  };

  if (result) {
    return (
      <div className="flex flex-col h-full bg-gray-50/50 p-6 overflow-y-auto space-y-6">
        <div className="flex items-center justify-between">
          <h4 className="font-black text-gray-900 tracking-tight">
            Your Captions
          </h4>
          <button
            onClick={() => setResult(null)}
            className="text-xs text-pink-600 font-black uppercase tracking-widest hover:underline">
            Generate New
          </button>
        </div>

        {Object.entries(result).map(([platform, caption]) => (
          <AIPlatformCaption
            key={platform}
            platform={platform}
            caption={caption}
            tone={tones[platform]}
            onRegenerate={() => {}}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      <div className="p-8 space-y-8 pb-32">
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">
            Generate Social Media Captions
          </h3>
          <p className="text-sm text-gray-500 font-medium">
            Create captions for multiple platforms in different tones
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Product Name
            </label>
            <input
              type="text"
              className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-pink-500 focus:bg-white transition-all font-bold text-sm"
              placeholder="e.g. Handwoven Gabi Blanket"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Product Description
            </label>
            <textarea
              className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-pink-500 focus:bg-white transition-all font-bold text-sm resize-none"
              placeholder="Describe your product, materials, what makes it special..."
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                Category
              </label>
              <select
                className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-pink-500 focus:bg-white transition-all font-bold text-sm appearance-none"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }>
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                Price in ETB
              </label>
              <input
                type="number"
                className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-pink-500 focus:bg-white transition-all font-bold text-sm"
                placeholder="e.g. 1200"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Target Platforms
            </label>
            <div className="flex flex-wrap gap-3">
              {["Facebook", "Instagram", "Telegram", "Twitter", "TikTok"].map(
                (p) => (
                  <button
                    key={p}
                    onClick={() => togglePlatform(p)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border-2 ${
                      formData.platforms.includes(p)
                        ? "bg-pink-50 border-pink-500 text-pink-600 shadow-md"
                        : "bg-white border-gray-100 text-gray-400 hover:border-gray-200"
                    }`}>
                    {p}
                  </button>
                ),
              )}
            </div>
          </div>

          {formData.platforms.map((p) => (
            <div
              key={p}
              className="space-y-3 animate-in slide-in-from-top-2 duration-300">
              <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                {p} Tone
              </label>
              <select
                className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-pink-500 focus:bg-white transition-all font-bold text-sm appearance-none"
                value={tones[p.toLowerCase()]}
                onChange={(e) =>
                  setTones({ ...tones, [p.toLowerCase()]: e.target.value })
                }>
                {toneOptions[p.toLowerCase() as keyof typeof toneOptions].map(
                  (t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ),
                )}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-white border-t border-gray-100 sticky bottom-0">
        <button
          onClick={handleGenerate}
          disabled={
            isLoading || !formData.name || formData.platforms.length === 0
          }
          className="w-full h-16 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-pink-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-3">
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Crafting your captions...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Captions
            </>
          )}
        </button>
      </div>
    </div>
  );
};
