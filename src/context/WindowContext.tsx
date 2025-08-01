"use client";

import React, { createContext, useReducer, useContext, ReactNode } from 'react';

// Define types for window state and actions
interface WindowState {
  id: string;
  title: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  isMinimized: boolean;
}

type Action =
  | { type: 'OPEN'; payload: { id: string; title: string } }
  | { type: 'CLOSE'; payload: { id: string } }
  | { type: 'FOCUS'; payload: { id: string } }
  | { type: 'MINIMIZE'; payload: { id: string } }
  | { type: 'MOVE'; payload: { id: string; position: { x: number; y: number } } };

interface WindowContextType {
  windows: WindowState[];
  dispatch: React.Dispatch<Action>;
}

// Create the context
const WindowContext = createContext<WindowContextType | undefined>(undefined);

// Reducer function to manage window state
const windowReducer = (state: WindowState[], action: Action): WindowState[] => {
  switch (action.type) {
    case 'OPEN':
      if (state.find(w => w.id === action.payload.id)) {
        return state.map(w => ({
          ...w,
          zIndex: w.id === action.payload.id ? Math.max(...state.map(win => win.zIndex), 0) + 1 : w.zIndex,
          isMinimized: w.id === action.payload.id ? false : w.isMinimized,
        }));
      }
      return [
        ...state,
        {
          id: action.payload.id,
          title: action.payload.title,
          position: { x: 200, y: 100 },
          size: { width: 600, height: 400 },
          zIndex: Math.max(0, ...state.map(w => w.zIndex)) + 1,
          isMinimized: false,
        },
      ];
    case 'CLOSE':
      return state.filter(w => w.id !== action.payload.id);
    case 'FOCUS':
      const maxZIndex = Math.max(...state.map(w => w.zIndex));
      return state.map(w =>
        w.id === action.payload.id ? { ...w, zIndex: maxZIndex + 1, isMinimized: false } : w
      );
    case 'MINIMIZE':
      return state.map(w =>
        w.id === action.payload.id ? { ...w, isMinimized: true } : w
      );
    case 'MOVE':
        return state.map(w =>
            w.id === action.payload.id ? { ...w, position: action.payload.position } : w
        );
    default:
      return state;
  }
};

// Provider component
export const WindowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [windows, dispatch] = useReducer(windowReducer, []);

  return (
    <WindowContext.Provider value={{ windows, dispatch }}>
      {children}
    </WindowContext.Provider>
  );
};

// Custom hook to use the window context
export const useWindows = () => {
  const context = useContext(WindowContext);
  if (context === undefined) {
    throw new Error('useWindows must be used within a WindowProvider');
  }
  return context;
};
