import { create } from 'zustand';
import { analyticsData } from '../data/data';

interface Category {
  id: string;
  name: string;
  sales: number;
  stock: number;
  trend: number[];
}

interface StoreState {
  data: typeof analyticsData;
  getCategoryById: (id: string) => Category | undefined;
}

export const useStore = create<StoreState>((set, get) => ({
  data: analyticsData,
  getCategoryById: (id: string) => 
    get().data.categories.find(cat => cat.id === id),
}));