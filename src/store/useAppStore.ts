import { create } from "zustand";
import { persist } from "zustand/middleware";
import { db } from "@/mocks/db";

interface AppState {
  /** The signed-in member's id, or null when on the login screen. */
  currentUserId: string | null;
  /** Mobile "More" menu open state. */
  moreMenuOpen: boolean;
  signIn: (memberId: string) => void;
  signOut: () => void;
  setMoreMenuOpen: (open: boolean) => void;
}

/**
 * Global client state: who's signed in + a little UI state.
 * Server/entity data lives in React Query, never here (Architecture §7).
 *
 * `currentUserId` is mirrored onto the mutable mock DB so services can resolve
 * "me" without importing the store (keeping the data layer framework-agnostic).
 */
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentUserId: db.currentUserId,
      moreMenuOpen: false,
      signIn: (memberId) => {
        db.currentUserId = memberId;
        set({ currentUserId: memberId });
      },
      signOut: () => {
        db.currentUserId = null;
        set({ currentUserId: null, moreMenuOpen: false });
      },
      setMoreMenuOpen: (open) => set({ moreMenuOpen: open }),
    }),
    {
      name: "biwa.portal.session",
      partialize: (state) => ({ currentUserId: state.currentUserId }),
      onRehydrateStorage: () => (state) => {
        // Keep the mock DB in sync with the persisted session on reload.
        if (state?.currentUserId) db.currentUserId = state.currentUserId;
      },
    },
  ),
);
