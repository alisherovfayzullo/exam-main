import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      items: [],
      add: (product) =>
        set((state) => ({
          items: [...state.items, product],
        })),
    }),
    { name: "product-storage" }
  )
);
