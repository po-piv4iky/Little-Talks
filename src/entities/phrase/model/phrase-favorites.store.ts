import { storage } from "@/shared/storage/storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface FavoriteStates {
  favoriteIds: string[];
}

interface FavoriteActions {
  toggleFavorite: (phraseId: string) => void;
}

type FavoriteStore = FavoriteStates & FavoriteActions;

export const useFavoritesStore = create<FavoriteStore>()(
  persist(
    (set) => ({
      favoriteIds: [],

      toggleFavorite: (praseId) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(praseId)
            ? state.favoriteIds.filter((id) => praseId !== id)
            : [...state.favoriteIds, praseId],
        })),
    }),
    {
      name: "favorites-store",
      storage: createJSONStorage(() => storage),
      partialize: (state) => ({
        favoriteIds: state.favoriteIds,
      }),
    },
  ),
);
