import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface BasketItem {
  id: string;
  name: string;
  price: number;
  image: any;
  quantity: number;
}

interface BasketContextType {
  basket: BasketItem[];
  addToBasket: (item: Omit<BasketItem, 'id'>) => void;
  removeFromBasket: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearBasket: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider = ({ children }: { children: ReactNode }) => {
  const [basket, setBasket] = useState<BasketItem[]>([]);

  const addToBasket = (item: Omit<BasketItem, 'id'>) => {
    setBasket(prevBasket => {
      // Check if item already exists in basket
      const existingItemIndex = prevBasket.findIndex(
        basketItem => basketItem.name === item.name
      );

      if (existingItemIndex > -1) {
        // Update quantity if item exists
        const updatedBasket = [...prevBasket];
        updatedBasket[existingItemIndex].quantity += item.quantity;
        return updatedBasket;
      } else {
        // Add new item with unique id
        const newItem: BasketItem = {
          ...item,
          id: Date.now().toString() + Math.random().toString(),
        };
        return [...prevBasket, newItem];
      }
    });
  };

  const removeFromBasket = (id: string) => {
    setBasket(prevBasket => prevBasket.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromBasket(id);
      return;
    }
    setBasket(prevBasket =>
      prevBasket.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearBasket = () => {
    setBasket([]);
  };

  const getTotalPrice = () => {
    return basket.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return basket.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <BasketContext.Provider
      value={{
        basket,
        addToBasket,
        removeFromBasket,
        updateQuantity,
        clearBasket,
        getTotalPrice,
        getTotalItems,
      }}
    >
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error('useBasket must be used within a BasketProvider');
  }
  return context;
};
