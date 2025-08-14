import React, { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';

const CreditContext = createContext();

export const useCredits = () => {
  const context = useContext(CreditContext);
  if (!context) {
    throw new Error('useCredits must be used within a CreditProvider');
  }
  return context;
};

export const CreditProvider = ({ children }) => {
  const { user } = useAuth();
  const [credits, setCredits] = useState(user?.credits || 250);
  const [usageHistory, setUsageHistory] = useState([
    { date: '2024-01-15', tool: 'Test Case Generator', credits: 5 },
    { date: '2024-01-14', tool: 'Code Converter', credits: 3 },
    { date: '2024-01-13', tool: 'Data Generator', credits: 4 },
  ]);

  const useCredits = (amount, tool) => {
    if (credits >= amount) {
      setCredits(prev => prev - amount);
      setUsageHistory(prev => [
        { date: new Date().toISOString().split('T')[0], tool, credits: amount },
        ...prev
      ]);
      return true;
    }
    return false;
  };

  const value = {
    credits,
    usageHistory,
    useCredits
  };

  return (
    <CreditContext.Provider value={value}>
      {children}
    </CreditContext.Provider>
  );
};