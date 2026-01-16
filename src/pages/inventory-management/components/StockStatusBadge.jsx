import React from 'react';

const StockStatusBadge = ({ status, quantity, reorderLevel }) => {
  const getStatusConfig = () => {
    const percentage = (quantity / reorderLevel) * 100;
    
    if (quantity === 0) {
      return {
        label: 'Out of Stock',
        className: 'bg-error/10 text-error border border-error/20'
      };
    } else if (percentage <= 25) {
      return {
        label: 'Critical',
        className: 'bg-error/10 text-error border border-error/20'
      };
    } else if (percentage <= 50) {
      return {
        label: 'Low Stock',
        className: 'bg-warning/10 text-warning border border-warning/20'
      };
    } else if (percentage <= 75) {
      return {
        label: 'Moderate',
        className: 'bg-accent/10 text-accent-foreground border border-accent/20'
      };
    } else {
      return {
        label: 'In Stock',
        className: 'bg-success/10 text-success border border-success/20'
      };
    }
  };

  const config = getStatusConfig();

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${config?.className}`}>
      {config?.label}
    </span>
  );
};

export default StockStatusBadge;