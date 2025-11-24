import React, { createContext, useContext, useState } from 'react';

export interface SearchParams {
  from: string;
  to: string;
  date: string;
}

interface SearchContextValue {
  params: SearchParams;
  setParams: (params: SearchParams) => void;
}

const defaultParams: SearchParams = { from: '', to: '', date: '' };

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [params, setParams] = useState<SearchParams>(defaultParams);

  return <SearchContext.Provider value={{ params, setParams }}>{children}</SearchContext.Provider>;
};

export const useSearchContext = (): SearchContextValue => {
  const ctx = useContext(SearchContext);
  if (!ctx) {
    throw new Error('useSearchContext must be used within SearchProvider');
  }
  return ctx;
};
