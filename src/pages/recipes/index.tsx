import React from 'react';
import { Sidebar } from '@/components/Layout/Sidebar';
import { Header } from '@/components/Layout/Header';
import { Plus, Eye, Edit2, Trash2 } from 'lucide-react';

interface Recipe {
  id: string;
  name: string;
  yield: number;
  cost: number;
  sellingPrice: number;
  margin: number;
}

const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Classic Chocolate Cake',
    yield: 8,
    cost: 12.5,
    sellingPrice: 35.0,
    margin: 64.3,
  },
  {
    id: '2',
    name: 'Vanilla Cupcake',
    yield: 12,
    cost: 8.0,
    sellingPrice: 3.5,
    margin: 56.2,
  },
  {
    id: '3',
    name: 'Bread Loaf',
    yield: 1,
    cost: 4.5,
    sellingPrice: 12.0,
    margin: 62.5,
  },
];

export default function Recipes() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-dark">Recipe Management</h1>
            <button className="flex items-center space-x-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg transition-colors">
              <Plus size={20} />
              <span>New Recipe</span>
            </button>
          </div>

          {/* Recipes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockRecipes.map((recipe) => (
              <div key={recipe.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold text-dark mb-4">{recipe.name}</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Yield:</span>
                    <span className="font-medium text-dark">{recipe.yield} portions</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Cost:</span>
                    <span className="font-medium text-dark">${recipe.cost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Selling Price:</span>
                    <span className="font-medium text-dark">${recipe.sellingPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Margin:</span>
                    <span className="px-2 py-1 bg-success/10 text-success rounded text-xs font-semibold">
                      {recipe.margin.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded transition-colors text-sm">
                    <Eye size={16} />
                    <span>View</span>
                  </button>
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors">
                    <Edit2 size={16} />
                  </button>
                  <button className="p-2 text-danger hover:bg-danger/10 rounded transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
