import { useState } from "react";
import { AIRequest } from "@/types/ai";
import { getClientToken } from "@/lib/utils/client-auth";

export const useAI = (providedToken?: string | null) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const callAI = async (params: AIRequest) => {
    setIsLoading(true);
    setError(null);

    // Use explicitly provided token first, then fall back to localStorage lookup
    const token = providedToken ?? getClientToken();

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (response.status === 401) {
        throw new Error("Please log in to use AI features");
      }

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to connect to AI assistant",
        );
      }

      return data.data || data;
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { callAI, isLoading, error };
};
