import React, { useState } from 'react';
import Icon from '../AppIcon';

const UserRoleIndicator = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getRoleBadgeColor = (role) => {
    const roleColors = {
      'Owner': 'bg-primary text-primary-foreground',
      'Manager': 'bg-secondary text-secondary-foreground',
      'Billing Staff': 'bg-accent text-accent-foreground',
      'Warehouse Staff': 'bg-warning text-warning-foreground',
      'Accountant': 'bg-muted text-muted-foreground'
    };
    return roleColors?.[role] || 'bg-muted text-muted-foreground';
  };

  const isReadOnly = user?.role === 'Accountant';

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    setIsOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <div className="relative">
      <button
        onClick={toggleMenu}
        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted transition-smooth"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-medium text-sm">
          {user?.name?.charAt(0)}
        </div>
        <div className="hidden lg:block text-left">
          <div className="text-sm font-medium text-foreground flex items-center gap-2">
            {user?.name}
            {isReadOnly && (
              <span className="text-xs px-2 py-0.5 bg-muted text-muted-foreground rounded-md">
                Read-only
              </span>
            )}
          </div>
          <div className={`text-xs px-2 py-0.5 rounded-md inline-block mt-0.5 ${getRoleBadgeColor(user?.role)}`}>
            {user?.role}
          </div>
        </div>
        <Icon name="ChevronDown" size={16} className="hidden lg:block" />
      </button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-[1050]"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-lg elevation-3 z-[1100]">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-medium">
                  {user?.name?.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-popover-foreground">{user?.name}</div>
                  <div className={`text-xs px-2 py-0.5 rounded-md inline-block mt-1 ${getRoleBadgeColor(user?.role)}`}>
                    {user?.role}
                  </div>
                </div>
              </div>
              {isReadOnly && (
                <div className="flex items-start gap-2 p-2 bg-muted rounded-md">
                  <Icon name="Info" size={14} className="text-muted-foreground mt-0.5" />
                  <p className="text-xs text-muted-foreground">
                    You have read-only access to view reports and data.
                  </p>
                </div>
              )}
            </div>
            <div className="p-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-smooth"
              >
                <Icon name="LogOut" size={16} />
                Logout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default UserRoleIndicator;