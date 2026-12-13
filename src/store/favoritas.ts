import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CoinId } from '../types';

type Favoritas = {
  favoritas: CoinId[];
  cambiarFavorita: (id: CoinId) => void;
};

export const useFavoritas = create<Favoritas>()(
  persist(
    set => ({
      favoritas: [],
      cambiarFavorita: id => set(estado => ({
        favoritas: estado.favoritas.includes(id)
          ? estado.favoritas.filter(actual => actual !== id)
          : [...estado.favoritas, id]
      }))
    }),
    { name: 'pulso-favoritas' }
  )
);
