import { useState, useEffect } from "react";
import { AIInteraction } from "@/types/ai";
import { getClientToken } from "@/lib/utils/client-auth";

export const useAIHistory = (type?: string, limit: number = 10) => {
  const [history, setHistory] = useState<AIInteraction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchHistory = async (isNew: boolean = false) => {
    const currentPage = isNew ? 1 : page;
    setIsLoading(true);
    setError(null);

    const token = getClientToken();

    try {
      const url = new URL("/api/ai/history", window.location.origin);
      url.searchParams.set("page", currentPage.toString());
      url.searchParams.set("limit", limit.toString());
      if (type && type !== "all") {
        url.searchParams.set("interaction_type", type);
      }

      const response = await fetch(url.toString(), {
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch history");
      }

      const items = data.data || data;

      if (isNew) {
        setHistory(items);
      } else {
        setHistory((prev) => [...prev, ...items]);
      }

      setHasMore(items.length === limit);
      if (items.length > 0) {
        setPage(currentPage + 1);
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory(true);
  }, [type]);

  const loadMore = () => {
    if (!isLoading && hasMore) {
      fetchHistory();
    }
  };

  return { history, isLoading, error, hasMore, loadMore };
};
