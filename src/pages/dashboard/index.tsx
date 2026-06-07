import React from 'react';
import { Sidebar } from '@/components/Layout/Sidebar';
import { Header } from '@/components/Layout/Header';
import { StatsCard } from '@/components/Dashboard/StatsCard';
import { RevenueChart } from '@/components/Dashboard/RevenueChart';
import { InventoryStatus } from '@/components/Dashboard/InventoryStatus';
import { DollarSign, Package, TrendingUp, ShoppingCart } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatsCard
              title="Total Revenue"
              value="$45,250"
              change={12.5}
              icon={<DollarSign size={24} />}
            />
            <StatsCard
              title="Total Cost"
              value="$18,900"
              change={-5.2}
              icon={<Package size={24} />}
            />
            <StatsCard
              title="Profit Margin"
              value="58.2%"
              change={8.1}
              icon={<TrendingUp size={24} />}
            />
            <StatsCard
              title="Total Sales"
              value="1,245"
              change={15.3}
              icon={<ShoppingCart size={24} />}
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RevenueChart />
            </div>
            <InventoryStatus />
          </div>
        </main>
      </div>
    </div>
  );
}
