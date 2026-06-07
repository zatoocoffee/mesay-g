import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  icon,
}) => {
  const isPositive = change ? change > 0 : false;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold mt-2 text-dark">{value}</h3>
          {change !== undefined && (
            <div className="flex items-center mt-2">
              {isPositive ? (
                <TrendingUp className="text-success" size={16} />
              ) : (
                <TrendingDown className="text-danger" size={16} />
              )}
              <span
                className={`ml-1 text-sm font-medium ${
                  isPositive ? 'text-success' : 'text-danger'
                }`}
              >
                {Math.abs(change)}%
              </span>
            </div>
          )}
        </div>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
    </div>
  );
};
