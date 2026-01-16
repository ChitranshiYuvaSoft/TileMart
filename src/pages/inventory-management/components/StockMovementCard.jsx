import React from 'react';
import Icon from '../../../components/AppIcon';
import { formatDateWithTime } from 'utils/dateUtils';

const StockMovementCard = ({ movement }) => {
  const getMovementIcon = () => {
    switch (movement?.type) {
      case 'sale':
        return { name: 'TrendingDown', color: 'text-error' };
      case 'purchase':
        return { name: 'TrendingUp', color: 'text-success' };
      case 'transfer':
        return { name: 'ArrowRightLeft', color: 'text-accent-foreground' };
      case 'adjustment':
        return { name: 'Settings', color: 'text-muted-foreground' };
      case 'damage':
        return { name: 'AlertTriangle', color: 'text-warning' };
      default:
        return { name: 'Package', color: 'text-muted-foreground' };
    }
  };

  const icon = getMovementIcon();

  return (
    <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-smooth">
      <div className={`w-8 h-8 rounded-full bg-background flex items-center justify-center flex-shrink-0 ${icon?.color}`}>
        <Icon name={icon?.name} size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="text-sm font-medium text-foreground truncate">{movement?.product}</p>
          <span className={`text-sm font-semibold whitespace-nowrap ${movement?.quantity > 0 ? 'text-success' : 'text-error'}`}>
            {movement?.quantity > 0 ? '+' : ''}{movement?.quantity}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mb-1">{movement?.description}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{movement?.user}</span>
          <span>&bull;</span>
          <span>{formatDateWithTime(movement?.timestamp)}</span>
        </div>
      </div>
    </div>
  );
};

export default StockMovementCard;