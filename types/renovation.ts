/**
 * Types for Renovation & Wealth Advisor module
 */

export interface BudgetItem {
  id: string;
  name: string;
  category: 'Materials' | 'Labor' | 'Permits' | 'Other';
  estimatedCost: number;
  actualCost: number;
}

export interface RenovationProject {
  id: string;
  name: string;
  budgetItems: BudgetItem[];
  totalEstimated: number;
  totalActual: number;
  status: 'Planning' | 'In Progress' | 'Completed';
}

export interface Quote {
  id: string;
  supplier: string;
  price: number;
  features: string[];
  rating: number;
}

export interface DIYTip {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedCost: number;
  valueImpact: number;
  imageUrl?: string;
}

export interface ROICalculation {
  renovationType: string;
  cost: number;
  estimatedValueIncrease: number;
  roi: number;
}
