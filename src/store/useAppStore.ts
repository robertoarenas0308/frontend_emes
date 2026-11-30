import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { UserState, useUserSlice } from './slice/useUserSlice';

export const useAppStore = create<UserState>()(
  devtools(
    persist(
      (...a) => ({
        ...useUserSlice(...a),
      }),
      {
        name: 'emsoperation-storage',
      },
    ),
  ),
);


