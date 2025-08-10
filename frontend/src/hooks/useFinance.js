import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext'; // ✅ named import must match

const useFinance = () => {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }

  return context;
};

export default useFinance;
