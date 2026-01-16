import React from 'react';

const NotificationBadge = ({ count, className = '' }) => {
  if (!count || count === 0) {
    return null;
  }

  const displayCount = count > 99 ? '99+' : count;

  return (
    <span 
      className={`absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 bg-error text-error-foreground text-xs font-bold rounded-full flex items-center justify-center z-[1200] ${className}`}
      aria-label={`${count} notifications`}
    >
      {displayCount}
    </span>
  );
};

export default NotificationBadge;