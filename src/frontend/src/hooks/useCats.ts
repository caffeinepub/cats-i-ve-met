import { useCallback, useState } from "react";
import type { CatEntry, Personality } from "../types/cats";

const STORAGE_KEY = "cats-ive-met";

function loadCats(): CatEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CatEntry[];
  } catch {
    return [];
  }
}

function saveCats(cats: CatEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cats));
}

export function useCats() {
  const [cats, setCats] = useState<CatEntry[]>(() => loadCats());

  const addCat = useCallback((entry: Omit<CatEntry, "id" | "createdAt">) => {
    const newCat: CatEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setCats((prev) => {
      const next = [newCat, ...prev];
      saveCats(next);
      return next;
    });
  }, []);

  const deleteCat = useCallback((id: string) => {
    setCats((prev) => {
      const next = prev.filter((c) => c.id !== id);
      saveCats(next);
      return next;
    });
  }, []);

  const getFilteredCats = useCallback(
    (filter: Personality | "All") => {
      const sorted = [...cats].sort((a, b) => b.createdAt - a.createdAt);
      if (filter === "All") return sorted;
      return sorted.filter((c) => c.personality === filter);
    },
    [cats],
  );

  const getCountByPersonality = useCallback(
    (personality: Personality) =>
      cats.filter((c) => c.personality === personality).length,
    [cats],
  );

  return { cats, addCat, deleteCat, getFilteredCats, getCountByPersonality };
}
