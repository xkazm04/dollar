"use client";

import { useState, useEffect, useCallback } from "react";

interface UpvoteData {
  [featureKey: string]: {
    count: number;
    voted: boolean;
  };
}

const STORAGE_KEY = "roadmap-feature-upvotes";

export function useFeatureUpvotes() {
  const [upvotes, setUpvotes] = useState<UpvoteData>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUpvotes(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Failed to load upvotes from localStorage");
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(upvotes));
      } catch (e) {
        console.warn("Failed to save upvotes to localStorage");
      }
    }
  }, [upvotes, isLoaded]);

  const toggleUpvote = useCallback((featureKey: string) => {
    setUpvotes((prev) => {
      const current = prev[featureKey] || { count: Math.floor(Math.random() * 20) + 5, voted: false };
      return {
        ...prev,
        [featureKey]: {
          count: current.voted ? current.count - 1 : current.count + 1,
          voted: !current.voted,
        },
      };
    });
  }, []);

  const getUpvoteData = useCallback(
    (featureKey: string) => {
      return upvotes[featureKey] || { count: Math.floor(Math.random() * 20) + 5, voted: false };
    },
    [upvotes]
  );

  return { toggleUpvote, getUpvoteData, isLoaded };
}
