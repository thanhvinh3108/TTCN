import { create } from "zustand";
import { persist } from "zustand/middleware";

export  const AdminUserStore = create(
    persist(
        (set) => ({
            user: [],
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
        { name: "user-Admin", getStorage: () => localStorage }
    )
);

export default AdminUserStore;
