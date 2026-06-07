export type UserRole = 'OWNER' | 'MANAGER' | 'STAFF';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  unit: string;
  cost: number;
  sellingPrice: number;
  reorderLevel: number;
  supplier?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Recipe {
  id: string;
  name: string;
  description?: string;
  yield: number;
  cost: number;
  sellingPrice: number;
  items: RecipeItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface RecipeItem {
  id: string;
  recipeId: string;
  inventoryId: string;
  quantity: number;
  inventory?: InventoryItem;
}

export type ProductionStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface Production {
  id: string;
  recipeId: string;
  recipe?: Recipe;
  batchSize: number;
  status: ProductionStatus;
  startedAt?: Date;
  completedAt?: Date;
  items: ProductionItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductionItem {
  id: string;
  productionId: string;
  inventoryId: string;
  quantity: number;
}

export type SaleStatus = 'PENDING' | 'COMPLETED' | 'RETURNED';

export interface Sale {
  id: string;
  productionId: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  paymentMethod: string;
  status: SaleStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface FinancialReport {
  id: string;
  month: number;
  year: number;
  totalRevenue: number;
  totalCost: number;
  profit: number;
  createdAt: Date;
}

export interface DashboardMetrics {
  totalRevenue: number;
  totalCost: number;
  profit: number;
  profitMargin: number;
  totalSales: number;
  lowStockItems: InventoryItem[];
  recentSales: Sale[];
}