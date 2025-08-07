// src/contexts/CurrencyContext.tsx
import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

const CurrencyContext = createContext<any>(null);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency] = useState('USD');

  const convertPrice = (priceStr: string) => {
    const priceNum = parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
    return `$${priceNum.toLocaleString()}`;
  };

  const convertPrice2 = (priceStr: string) => {
     const priceNum = parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
     return priceNum;
  }

  const value = { currency, convertPrice, convertPrice2 };

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};

export const useCurrency = () => useContext(CurrencyContext);