import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface LowStockItem {
  id: string;
  name: string;
  quantity: number;
  reorderLevel: number;
}

const mockData: LowStockItem[] = [
  { id: '1', name: 'All-Purpose Flour', quantity: 5, reorderLevel: 20 },
  { id: '2', name: 'Butter', quantity: 3, reorderLevel: 15 },
  { id: '3', name: 'Sugar', quantity: 8, reorderLevel: 30 },
];

export const InventoryStatus: React.FC = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-dark mb-4 flex items-center">
        <AlertTriangle className="text-warning mr-2" size={20} />
        Low Stock Items
      </h3>
      <div className="space-y-3">
        {mockData.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div>
              <p className="font-medium text-dark">{item.name}</p>
              <p className="text-sm text-gray-500">
                Current: {item.quantity} | Reorder: {item.reorderLevel}
              </p>
            </div>
            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-danger"
                style={{
                  width: `${Math.min((item.quantity / item.reorderLevel) * 100, 100)}%`,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
