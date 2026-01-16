import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const CustomerSelector = ({ selectedCustomer, onCustomerSelect, onAddNew }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);

  const customers = [
    {
      id: 1,
      name: "Rajesh Construction Pvt Ltd",
      phone: "+91 98765 43210",
      email: "rajesh@construction.com",
      gstNumber: "29ABCDE1234F1Z5",
      outstandingBalance: 125000,
      creditLimit: 500000,
      address: "Plot 45, Industrial Area, Phase 2, Bangalore"
    },
    {
      id: 2,
      name: "Modern Interiors",
      phone: "+91 87654 32109",
      email: "info@moderninteriors.com",
      gstNumber: "29FGHIJ5678K2L6",
      outstandingBalance: 0,
      creditLimit: 300000,
      address: "Shop 12, MG Road, Bangalore"
    },
    {
      id: 3,
      name: "Sharma Builders",
      phone: "+91 76543 21098",
      email: "sharma@builders.com",
      gstNumber: "29MNOPQ9012R3S7",
      outstandingBalance: 85000,
      creditLimit: 400000,
      address: "Building 8, Whitefield, Bangalore"
    },
    {
      id: 4,
      name: "Elite Renovations",
      phone: "+91 65432 10987",
      email: "elite@renovations.com",
      gstNumber: "29TUVWX3456Y4Z8",
      outstandingBalance: 45000,
      creditLimit: 250000,
      address: "Floor 3, Koramangala, Bangalore"
    }
  ];

  const filteredCustomers = customers?.filter(customer =>
    customer?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    customer?.phone?.includes(searchQuery) ||
    customer?.gstNumber?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleCustomerSelect = (customer) => {
    onCustomerSelect(customer);
    setIsOpen(false);
    setSearchQuery('');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex items-center gap-2 md:gap-3">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex-1 flex items-center justify-between px-4 py-3 bg-input border border-border rounded-[10px] hover:border-primary transition-smooth"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="User" size={20} color="var(--color-primary)" />
            </div>
            <div className="text-left min-w-0">
              {selectedCustomer ? (
                <>
                  <div className="text-sm font-medium text-foreground truncate">
                    {selectedCustomer?.name}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {selectedCustomer?.phone}
                  </div>
                </>
              ) : (
                <div className="text-sm text-muted-foreground">
                  Select Customer
                </div>
              )}
            </div>
          </div>
          <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} size={20} className="flex-shrink-0" />
        </button>

        <button
          onClick={onAddNew}
          className="w-12 h-12 bg-primary text-primary-foreground rounded-[10px] flex items-center justify-center hover:bg-primary/90 transition-smooth flex-shrink-0"
          aria-label="Add new customer"
        >
          <Icon name="Plus" size={20} />
        </button>
      </div>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-[10px] elevation-3 z-[100] max-h-[400px] overflow-hidden flex flex-col">
          <div className="p-3 border-b border-border">
            <Input
              type="search"
              placeholder="Search by name, phone, or GST..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-full"
            />
          </div>

          <div className="overflow-y-auto">
            {filteredCustomers?.length > 0 ? (
              filteredCustomers?.map((customer) => (
                <button
                  key={customer?.id}
                  onClick={() => handleCustomerSelect(customer)}
                  className="w-full px-4 py-3 hover:bg-muted transition-smooth text-left border-b border-border last:border-b-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">
                        {customer?.name}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 truncate">
                        {customer?.phone} • {customer?.gstNumber}
                      </div>
                      {customer?.outstandingBalance > 0 && (
                        <div className="text-xs text-warning mt-1">
                          Outstanding: {formatCurrency(customer?.outstandingBalance)}
                        </div>
                      )}
                    </div>
                    {selectedCustomer?.id === customer?.id && (
                      <Icon name="Check" size={16} color="var(--color-primary)" />
                    )}
                  </div>
                </button>
              ))
            ) : (
              <div className="p-8 text-center">
                <Icon name="Search" size={32} className="mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">No customers found</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerSelector;