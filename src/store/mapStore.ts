import { create } from "zustand";
import { Position, ZoneType, ModalType } from "@/types";

interface MapStore {
  // Character position
  characterPosition: Position;
  setCharacterPosition: (position: Position) => void;

  // Current zone
  currentZone: ZoneType;
  setCurrentZone: (zone: ZoneType) => void;

  // Modal state
  isModalOpen: boolean;
  modalType: ModalType;
  openModal: (type: Exclude<ModalType, null>) => void;
  closeModal: () => void;
}

export const useMapStore = create<MapStore>((set) => ({
  // Initial character position (center of map)
  characterPosition: { x: 400, y: 300 },
  setCharacterPosition: (position) => set({ characterPosition: position }),

  // Initial zone
  currentZone: "none",
  setCurrentZone: (zone) => set({ currentZone: zone }),

  // Modal state
  isModalOpen: false,
  modalType: null,
  openModal: (type) => set({ isModalOpen: true, modalType: type }),
  closeModal: () => set({ isModalOpen: false, modalType: null }),
}));
