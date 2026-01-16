import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Icon from '../AppIcon';
import Button from './Button';
import { path } from 'd3';

const Header = () => {
  const { user } = useSelector(state => state.auth);
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const currentUser = {
    name:
      `${user?.firstName || ''} ${user?.lastName || ''}`.trim() ||
      user?.email ||
      'User',
    roles: Array.isArray(user?.role)
      ? user.role
      : user?.role
      ? [user.role]
      : [],
  };

  const navigationItems = [
    {
      label: 'Owners',
      path: '/owner-manager',
      icon: 'Users',
      roles: ['SUPERADMIN'],
    },
    {
      label: 'Branches',
      path: '/branch-manager',
      icon: 'Users',
      roles: ['OWNER'],
    },
    {
      label: 'Categories',
      path: '/category-master',
      icon: 'Tags',
      roles: ['OWNER', 'BRANCH'],
    },
    // {
    //   label: 'Products',
    //   path: '/product-master',
    //   icon: 'Tag',
    //   roles: ['OWNER', 'MANAGER'],
    // },
    // {
    //   label: 'Inventory',
    //   path: '/inventory-management',
    //   icon: 'Box',
    // },
  ];

  const filteredNavItems = navigationItems.filter(item =>
    !item.roles?.length ||
    currentUser.roles.some(role => item.roles.includes(role))
  );

  const isActive = path =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path);

  const handleQuickBill = () => {
    window.location.href = '/billing?mode=quick';
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  useEffect(() => {
    const closeOnEsc = e => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEsc);
    return () => window.removeEventListener('keydown', closeOnEsc);
  }, []);

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-[1000] bg-card border-b border-border">
        <div className="px-4">
          <div className="flex items-center justify-between h-16">
            {/* LEFT */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-muted/10 rounded-md flex items-center justify-center">
                <Icon name="Grid3x3" size={18} color="var(--color-primary)" />
              </div>
              <span className="hidden sm:block text-lg font-semibold">
                TileMart
              </span>
            </Link>

            {/* CENTER NAV (DESKTOP) */}
           <div className='flex items-center gap-6 w-[60%] justify-end'>
           <nav className="hidden lg:flex items-center gap-6">
              {filteredNavItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md transition
                    ${
                      isActive(item.path)
                        ? 'text-primary font-semibold'
                        : 'text-muted-foreground hover:text-primary'
                    }`}
                >
                  <Icon name={item.icon} size={18} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
           </div>

            {/* RIGHT */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* QUICK BILL */}
              <Button
                className="hidden md:flex"
                iconName="Zap"
                onClick={handleQuickBill}
              >
                Quick Bill
              </Button>

              {/* USER MENU */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted"
                >
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-medium">
                      {currentUser.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {currentUser.roles.join(', ')}
                    </div>
                  </div>
                  <Icon name="ChevronDown" size={16} />
                </button>

                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-[1050]"
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-popover border rounded-lg z-[1100]">
                      <div className="p-4 border-b">
                        <div className="text-sm font-medium">
                          {currentUser.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {currentUser.roles.join(', ')}
                        </div>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted"
                      >
                        <Icon name="LogOut" size={16} />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* MOBILE MENU BUTTON */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-md hover:bg-muted"
              >
                <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-[1050] lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-16 inset-x-0 bottom-0 bg-card z-[1100] lg:hidden animate-in slide-in-from-top">
            <div className="p-4 border-b">
              <div className="font-semibold">{currentUser.name}</div>
              <div className="text-xs text-muted-foreground">
                {currentUser.roles.join(', ')}
              </div>
            </div>

            <nav className="p-4 space-y-2">
              {filteredNavItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md
                    ${
                      isActive(item.path)
                        ? 'text-primary font-semibold'
                        : 'text-muted-foreground hover:text-primary'
                    }`}
                >
                  <Icon name={item.icon} size={20} />
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t">
              <Button
                fullWidth
                iconName="Zap"
                onClick={handleQuickBill}
              >
                Quick Bill
              </Button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
