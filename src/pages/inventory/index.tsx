import React, { useState } from 'react';
import { Sidebar } from '@/components/Layout/Sidebar';
import { Header } from '@/components/Layout/Header';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  unit: string;
  cost: number;
  sellingPrice: number;
  category: string;
}

const mockItems: InventoryItem[] = [
  {
    id: '1',
    name: 'All-Purpose Flour',
    sku: 'FLOUR-001',
    quantity: 50,
    unit: 'kg',
    cost: 2.5,
    sellingPrice: 4.5,
    category: 'Dry Goods',
  },
  {
    id: '2',
    name: 'Butter',
    sku: 'BUTR-001',
    quantity: 20,
    unit: 'kg',
    cost: 8.0,
    sellingPrice: 12.0,
    category: 'Dairy',
  },
  {
    id: '3',
    name: 'Eggs',
    sku: 'EGG-001',
    quantity: 200,
    unit: 'pcs',
    cost: 0.5,
    sellingPrice: 1.0,
    category: 'Dairy',
  },
];

export default function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>(mockItems);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-dark">Inventory Management</h1>
            <button className="flex items-center space-x-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg transition-colors">
              <Plus size={20} />
              <span>Add Item</span>
            </button>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Item Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">SKU</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Quantity</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Cost</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Selling Price</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Margin</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredItems.map((item) => {
                  const margin = ((item.sellingPrice - item.cost) / item.sellingPrice) * 100;
                  return (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-dark font-medium">{item.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{item.sku}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">${item.cost.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">${item.sellingPrice.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-semibold">
                          {margin.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors">
                          <Edit2 size={16} />
                        </button>
                        <button className="p-2 text-danger hover:bg-danger/10 rounded transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
