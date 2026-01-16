import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbTrail = () => {
  const location = useLocation();
  const pathnames = location?.pathname?.split('/')?.filter(x => x);

  const breadcrumbMap = {
    'billing': 'Billing',
    'inventory-management': 'Inventory',
    'product-master': 'Products',
    'customer-ledger': 'Customers',
    'purchase-management': 'Purchases',
    'owner-manager': 'Owner Management'
  };

  if (pathnames?.length === 0) {
    return null;
  }

  const breadcrumbs = pathnames?.map((value, index) => {
    const to = `/${pathnames?.slice(0, index + 1)?.join('/')}`;
    const label = breadcrumbMap?.[value] || value?.split('-')?.map(word => 
      word?.charAt(0)?.toUpperCase() + word?.slice(1)
    )?.join(' ');
    const isLast = index === pathnames?.length - 1;

    return {
      to,
      label,
      isLast
    };
  });

  return (
    <nav className="flex items-center gap-2 py-4 text-sm" aria-label="Breadcrumb">
      <Link
        to="/"
        className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth"
      >
        <Icon name="Home" size={16} />
        <span className="hidden sm:inline">Dashboard</span>
      </Link>
      {breadcrumbs?.map((crumb, index) => (
        <React.Fragment key={crumb?.to}>
          <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
          {crumb?.isLast ? (
            <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">
              {crumb?.label}
            </span>
          ) : (
            <Link
              to={crumb?.to}
              className="text-muted-foreground hover:text-foreground transition-smooth truncate max-w-[150px] sm:max-w-none"
            >
              {crumb?.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default BreadcrumbTrail;