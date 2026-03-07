import React, { useState } from "react";
import { Loader2, Coins } from "lucide-react";
import { useAI } from "@/hooks/useAI";
import { AIPriceResult } from "./AIPriceResult";
import { PriceResult } from "@/types/ai";

type AIPricePayload = {
  type?: string;
} | null;

const categories = [
  "Gabi",
  "Crochet",
  "Handmade Jewelry",
  "Traditional Dress - Women",
  "Traditional Dress - Men",
  "Handmade Bags",
  "Ethiopian Coffee Sets",
  "Woven Baskets",
];

const timeOptions = [
  "< 1 hour",
  "1-3 hours",
  "4-8 hours",
  "1-2 days",
  "3+ days",
];

const skillLevels = ["Beginner", "Intermediate", "Advanced", "Expert"];

const targetCustomers = [
  "All",
  "Local market",
  "Urban professionals",
  "Tourists",
  "Export buyers",
];

interface AIPriceTabProps {
  language: "en" | "am";
  initialPayload?: AIPricePayload;
  onClearPayload: () => void;
  token?: string | null;
}

export const AIPriceTab: React.FC<AIPriceTabProps> = ({
  language,
  initialPayload,
  onClearPayload,
  token,
}) => {
  const { callAI, isLoading } = useAI(token);
  const [formData, setFormData] = useState({
    type: "",
    materials: "",
    time: "",
    skill: "",
    similar: "",
    target: "All",
  });

  // Handle incoming payload
  React.useEffect(() => {
    if (initialPayload?.type) {
      setFormData((prev) => ({
        ...prev,
        type: initialPayload.type ?? prev.type,
      }));
      onClearPayload();
    }
  }, [initialPayload, onClearPayload]);

  const [result, setResult] = useState<PriceResult | null>(null);

  const handleEstimate = async () => {
    if (!formData.type || !formData.materials) return;

    try {
      const prompt = `Estimate a fair selling price in ETB for:
    Product type: ${formData.type}
    Materials: ${formData.materials}
    Time to make: ${formData.time}
    Skill level: ${formData.skill}
    Similar market prices: ${formData.similar || "not provided"}
    Target customer: ${formData.target}

    Respond ONLY in this JSON format:
    {
      "min_price": number,
      "recommended_price": number,
      "premium_price": number,
      "explanation": "2-3 sentence explanation",
      "tips": ["tip1", "tip2", "tip3"]
    }`;

      const response = await callAI({
        prompt,
        interaction_type: "price_suggestion",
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
          setResult({
            min_price: 1000,
            recommended_price: 1500,
            premium_price: 2000,
            explanation: jsonStr,
            tips: ["Consider the local market", "Account for material costs"],
          });
        }
      } catch {
        setResult({
          min_price: 1000,
          recommended_price: 1500,
          premium_price: 2000,
          explanation: response.response || response,
          tips: ["Consider the local market", "Account for material costs"],
        });
      }
    } catch {
      // Hook-level error state already captures API errors.
    }
  };

  const handleUsePrice = () => {
    if (result) {
      window.dispatchEvent(
        new CustomEvent("yesua-ai-feedback", {
          detail: { type: "price", value: result.recommended_price },
        }),
      );
    }
  };

  if (result) {
    return (
      <div className="flex flex-col h-full bg-gray-50/50 p-6 overflow-y-auto space-y-6">
        <div className="flex items-center justify-between">
          <h4 className="font-black text-gray-900 tracking-tight">
            Price Estimate
          </h4>
          <button
            onClick={() => setResult(null)}
            className="text-xs text-green-600 font-black uppercase tracking-widest hover:underline">
            Reset Form
          </button>
        </div>

        <AIPriceResult result={result} onFollowUp={() => {}} />
        <div className="pt-2">
          <button
            onClick={handleUsePrice}
            className="w-full h-14 bg-green-50 text-green-600 border border-green-200 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-green-600 hover:text-white transition-all shadow-sm">
            Apply this price to form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      <div className="p-8 space-y-8 pb-32">
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">
            Estimate Your Product Price
          </h3>
          <p className="text-sm text-gray-500 font-medium">
            Get a fair ETB price based on Ethiopian market conditions
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Product Type
            </label>
            <select
              className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-green-500 focus:bg-white transition-all font-bold text-sm appearance-none"
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }>
              <option value="">Select product type</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Materials Used
            </label>
            <textarea
              className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-green-500 focus:bg-white transition-all font-bold text-sm resize-none"
              placeholder="e.g. Pure Ethiopian cotton, natural dyes, handspun thread..."
              rows={2}
              value={formData.materials}
              onChange={(e) =>
                setFormData({ ...formData, materials: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                Time to Make
              </label>
              <select
                className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-green-500 focus:bg-white transition-all font-bold text-sm appearance-none"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }>
                <option value="">Select time</option>
                {timeOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
                Skill Level
              </label>
              <select
                className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-green-500 focus:bg-white transition-all font-bold text-sm appearance-none"
                value={formData.skill}
                onChange={(e) =>
                  setFormData({ ...formData, skill: e.target.value })
                }>
                <option value="">Select level</option>
                {skillLevels.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Similar products (optional)
            </label>
            <input
              type="text"
              className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-green-500 focus:bg-white transition-all font-bold text-sm"
              placeholder="e.g. I've seen similar items sell for ETB 500–800"
              value={formData.similar}
              onChange={(e) =>
                setFormData({ ...formData, similar: e.target.value })
              }
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-900 uppercase tracking-widest ml-1">
              Your target customer
            </label>
            <select
              className="w-full h-14 px-6 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-green-500 focus:bg-white transition-all font-bold text-sm appearance-none"
              value={formData.target}
              onChange={(e) =>
                setFormData({ ...formData, target: e.target.value })
              }>
              {targetCustomers.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white border-t border-gray-100 sticky bottom-0">
        <button
          onClick={handleEstimate}
          disabled={isLoading || !formData.type || !formData.materials}
          className="w-full h-16 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-green-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-3">
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Calculating fair price...
            </>
          ) : (
            <>
              <Coins size={20} />
              Estimate Price
            </>
          )}
        </button>
      </div>
    </div>
  );
};
