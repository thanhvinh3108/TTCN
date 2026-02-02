import { create } from "zustand";
import { persist } from "zustand/middleware";

export const employerStore = create(
  persist(
    (set) => ({
      user: null,
      setUser: (userData) =>
        set((state) => ({
          user: { ...state.user, ...userData }
        })),

      createUser: (userData) =>
        set(() => ({
          user: userData
        })),


      clearUser: () => set({ user: null }),
    }),
    { name: "user-store", getStorage: () => localStorage }
  )
);

