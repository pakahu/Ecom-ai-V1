import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Dialect = 'Darija' | 'Khaliji' | 'Masri' | 'Levantin' | 'Arabe Standard';

export interface ProductData {
  url?: string;
  imageBase64?: string;
  mimeType?: string;
  analysis?: string;
  score?: number;
}

interface AppContextProps {
  dialect: Dialect;
  setDialect: (d: Dialect) => void;
  productData: ProductData;
  setProductData: (d: ProductData) => void;
  angles: string;
  setAngles: (a: string) => void;
  videoScript: string;
  setVideoScript: (v: string) => void;
  adCopy: string;
  setAdCopy: (a: string) => void;
  landingPage: string;
  setLandingPage: (l: string) => void;
  currentStep: number;
  setCurrentStep: (s: number) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [dialect, setDialect] = useState<Dialect>('Darija');
  const [productData, setProductData] = useState<ProductData>({});
  const [angles, setAngles] = useState<string>('');
  const [videoScript, setVideoScript] = useState<string>('');
  const [adCopy, setAdCopy] = useState<string>('');
  const [landingPage, setLandingPage] = useState<string>('');
  const [currentStep, setCurrentStep] = useState<number>(1);

  return (
    <AppContext.Provider
      value={{
        dialect,
        setDialect,
        productData,
        setProductData,
        angles,
        setAngles,
        videoScript,
        setVideoScript,
        adCopy,
        setAdCopy,
        landingPage,
        setLandingPage,
        currentStep,
        setCurrentStep,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
