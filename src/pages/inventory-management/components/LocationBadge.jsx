import React from 'react';
import Icon from '../../../components/AppIcon';

const LocationBadge = ({ location, count }) => {
  const getLocationConfig = () => {
    switch (location) {
      case 'warehouse':
        return {
          icon: 'Warehouse',
          label: 'Warehouse',
          className: 'bg-primary/10 text-primary'
        };
      case 'showroom':
        return {
          icon: 'Store',
          label: 'Showroom',
          className: 'bg-secondary/10 text-secondary'
        };
      default:
        return {
          icon: 'MapPin',
          label: 'Total',
          className: 'bg-muted text-muted-foreground'
        };
    }
  };

  const config = getLocationConfig();

  return (
    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${config?.className}`}>
      <Icon name={config?.icon} size={14} />
      <span className="text-xs font-medium">{count}</span>
    </div>
  );
};

export default LocationBadge;