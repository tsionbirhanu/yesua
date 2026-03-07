"use client";

import React, { useState, ChangeEvent } from "react";
import { ChevronDown, Sparkles, Coins } from "lucide-react";

const PostProduct = () => {
  // Merged Initial State
  const [formData, setFormData] = useState({
    title: "Vintage Inspired Crochet Shawl",
    category: "Crochet",
    description:
      "This beautiful shawl is handmade using 100% locally sourced cotton yarn. The pattern features intricate floral motifs inspired by traditional Ethiopian craftsmanship.",
    price: "0.00",
    stock: "1",
    productionTime: "Ready to ship",
    story: "",
    deliveryMethods: ["Standard Delivery"],
  });

  const [images, setImages] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // AI Integration: Listen for generated data from AI Panel
  React.useEffect(() => {
    const handleAIFeedback = (e: any) => {
      const { type, value } = e.detail;
      if (type === 'description') {
        setFormData(prev => ({ ...prev, description: value }));
      } else if (type === 'price') {
        setFormData(prev => ({ ...prev, price: value.toString() }));
      }
    };
    window.addEventListener('yesua-ai-feedback', handleAIFeedback);
    return () => window.removeEventListener('yesua-ai-feedback', handleAIFeedback);
  }, []);

  // Handler for text inputs, textareas, and selects
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handler for checkboxes
  const handleCheckboxChange = (method: string) => {
    setFormData((prev) => {
      const currentMethods = prev.deliveryMethods || [];
      if (currentMethods.includes(method)) {
        return {
          ...prev,
          deliveryMethods: currentMethods.filter((m) => m !== method),
        };
      } else {
        return { ...prev, deliveryMethods: [...currentMethods, method] };
      }
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const handlePublish = async () => {
    try {
      setLoading(true);
      setError(null);

      // 1. Upload images if any
      const uploadedUrls: string[] = [];
      for (const file of images) {
        const uploadForm = new FormData();
        uploadForm.append("file", file);

        const uploadRes = await fetch("/api/upload/profile-picture", {
          method: "POST",
          body: uploadForm,
        });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok)
          throw new Error(uploadData.error || "Failed to upload image.");
        if (uploadData.data?.url) uploadedUrls.push(uploadData.data.url);
      }

      // 2. Publish Product
      const productPayload = {
        name: formData.title,
        description: formData.description,
        price: Number(formData.price),
        quantity: Number(formData.stock),
        category: formData.category,
        images: uploadedUrls,
      };

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productPayload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to publish product.");

      alert("Product published successfully!");
      // Reset or redirect here
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF5E6] flex justify-center py-12 px-4">
      <div className="max-w-3xl w-full">
        <h1 className="text-4xl font-serif font-bold text-[#2D333D] mb-8 text-center md:text-left">
          Post a Product
        </h1>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 shadow-sm border border-red-100">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm p-8 space-y-8">
          {/* Basic Info Section */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-[#2D333D] mb-2">
                Product Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#5C2D18]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#2D333D] mb-2">
                Category
              </label>
              <div className="relative">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full p-3 border border-[#E5E7EB] rounded-lg appearance-none bg-white focus:outline-none">
                  <option value="Crochet">Crochet</option>
                  <option value="Gabi">Gabi</option>
                  <option value="Handmade Jewelry">Handmade Jewelry</option>
                  <option value="Traditional Dress - Women">
                    Traditional Dress - Women
                  </option>
                  <option value="Traditional Dress - Men">
                    Traditional Dress - Men
                  </option>
                  <option value="Handmade Bags">Handmade Bags</option>
                  <option value="Ethiopian Coffee Sets">
                    Ethiopian Coffee Sets
                  </option>
                  <option value="Woven Baskets">Woven Baskets</option>
                </select>
                <ChevronDown className="absolute right-3 top-3.5 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-[#2D333D]">
                  Product Description
                </label>
                <button
                  onClick={() => window.dispatchEvent(new CustomEvent('open-yesua-ai', { 
                    detail: { tab: 'chat', payload: { type: 'product_description', name: formData.title } } 
                  }))}
                  className="flex items-center gap-1.5 text-xs font-black text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-all"
                >
                  <Sparkles size={12} />
                  Generate with AI
                </button>
              </div>
              <textarea
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#5C2D18] resize-none"
              />
              <p className="text-xs text-gray-400 mt-2 italic">
                Pro tip: Mention the specific techniques used in your work.
              </p>
            </div>

            {/* Images Upload Section */}
            <div>
              <label className="block text-sm font-semibold text-[#2D333D] mb-2">
                Product Images
              </label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="w-full p-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#5C2D18]"
              />
              {images.length > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                  {images.length} file(s) selected
                </p>
              )}
            </div>
          </div>

          <hr className="border-[#F3F4F6]" />

          {/* Pricing & Inventory Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#2D333D]">
              Pricing & Inventory
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-[#2D333D]">
                    Price (ETB)
                  </label>
                  <button
                    onClick={() => window.dispatchEvent(new CustomEvent('open-yesua-ai', { 
                      detail: { tab: 'price', payload: { type: formData.category } } 
                    }))}
                    className="flex items-center gap-1 text-[10px] font-black text-green-600 hover:text-green-700 bg-green-50 px-2 py-1 rounded-lg transition-all"
                  >
                    <Coins size={10} />
                    Estimate Price
                  </button>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full p-3 border border-[#E5E7EB] rounded-lg"
                  />
                  <span className="absolute right-3 top-3 text-gray-400 text-sm">
                    ETB
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2D333D] mb-2">
                  Stock Quantity
                </label>
                <input
                  type="text"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full p-3 border border-[#E5E7EB] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2D333D] mb-2">
                  Production Time
                </label>
                <div className="relative">
                  <select
                    name="productionTime"
                    value={formData.productionTime}
                    onChange={handleChange}
                    className="w-full p-3 border border-[#E5E7EB] rounded-lg appearance-none bg-white">
                    <option value="Ready to ship">Ready to ship</option>
                    <option value="1-3 Days">1-3 Days</option>
                    <option value="1 Week">1 Week</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400 w-5 h-5 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Meet the Maker Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#2D333D]">
              Meet the Maker
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[#2D333D] mb-2">
                The Story behind this product
              </label>
              <textarea
                name="story"
                value={formData.story}
                onChange={handleChange}
                placeholder="What inspired you to create this piece?"
                className="w-full p-4 border border-[#E5E7EB] rounded-lg h-32 focus:outline-none"
              />
            </div>
          </div>

          {/* Delivery Methods Section */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-[#2D333D]">
              Delivery Methods
            </label>
            <div className="flex flex-wrap gap-4">
              {[
                "Standard Delivery",
                "Pickup (Addis Ababa)",
                "Express Courier",
              ].map((method) => {
                const isChecked =
                  formData.deliveryMethods?.includes(method) || false;
                return (
                  <label
                    key={method}
                    className={`flex items-center px-5 py-4 rounded-2xl border cursor-pointer transition-all ${
                      isChecked
                        ? "bg-[#FFF8F4] border-[#FBE9E0]"
                        : "bg-white border-[#F3F4F6]"
                    }`}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleCheckboxChange(method)}
                      className="w-5 h-5 rounded border-gray-300 accent-[#5C2D18] mr-3"
                    />
                    <span
                      className={`text-sm font-medium ${isChecked ? "text-[#1F2937]" : "text-gray-600"}`}>
                      {method}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-6">
            <button
              disabled={loading}
              className="px-10 py-3 border-2 border-[#5C2D18] text-[#5C2D18] font-bold rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50">
              Cancel
            </button>
            <button
              onClick={handlePublish}
              disabled={loading}
              className="px-12 py-3 bg-[#5C2D18] text-white font-bold rounded-xl shadow-lg hover:bg-[#4a2413] transition-colors disabled:opacity-50 flex items-center justify-center">
              {loading ? "Publishing..." : "Publish"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostProduct;
