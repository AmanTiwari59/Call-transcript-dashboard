import { useContext } from 'react';
import { DashboardContext } from './DashboardContext';
import type { IDashboardContextValue } from '../types/IDashboardContext';

export function useDashboardContext(): IDashboardContextValue {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboardContext must be used within a DashboardProvider');
  }
  return context;
}
