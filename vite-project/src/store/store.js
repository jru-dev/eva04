import { create } from 'zustand';


export const useDBStore = create((set) => ({
    entities: [],
    page: 1,
    fetchEntities: async (page = 1) => {
        const res = await fetch(`https://dragonball-api.com/api/characters?page=${page}`);
        const data = await res.json();
        set({ entities: data.items, page });
    }
}));