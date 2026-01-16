import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import CustomerCard from './components/CustomerCard';
import CustomerTable from './components/CustomerTable';
import CustomerDetailPanel from './components/CustomerDetailPanel';
import FilterPanel from './components/FilterPanel';

const CustomerLedger = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('table');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    balanceRange: 'all',
    aging: 'all',
    fromDate: '',
    toDate: ''
  });

  const mockCustomers = [
    {
      id: 1,
      name: "Rajesh Construction",
      phone: "+91 98765 43210",
      email: "rajesh@construction.com",
      address: "Plot 45, Industrial Area, Sector 18, Gurgaon, Haryana - 122015",
      gstNumber: "07AABCU9603R1ZM",
      outstandingBalance: 125000,
      creditLimit: 200000,
      status: "Active",
      lastTransactionDate: "2026-01-03T14:30:00",
      createdDate: "2024-06-15T10:00:00",
      totalInvoices: 45,
      totalPaid: 875000,
      transactions: [
        {
          id: 1,
          type: "Invoice",
          referenceNumber: "INV-2026-0103",
          date: "2026-01-03T14:30:00",
          amount: 45000,
          runningBalance: 125000,
          description: "Vitrified tiles 600×600 - 50 boxes"
        },
        {
          id: 2,
          type: "Payment",
          referenceNumber: "PAY-2026-0102",
          date: "2026-01-02T11:15:00",
          amount: 80000,
          runningBalance: 80000,
          paymentMethod: "NEFT",
          paymentReference: "NEFT202601020012345",
          description: "Payment against INV-2025-1228"
        },
        {
          id: 3,
          type: "Invoice",
          referenceNumber: "INV-2025-1228",
          date: "2025-12-28T16:45:00",
          amount: 160000,
          runningBalance: 160000,
          description: "Marble slabs Italian Statuario - 25 sq.ft"
        }
      ]
    },
    {
      id: 2,
      name: "Sharma Builders",
      phone: "+91 98234 56789",
      email: "sharma.builders@gmail.com",
      address: "B-23, Builder's Colony, Dwarka, New Delhi - 110075",
      gstNumber: "07AADCS2460P1ZP",
      outstandingBalance: 185000,
      creditLimit: 150000,
      status: "Credit Limit Exceeded",
      lastTransactionDate: "2026-01-04T10:20:00",
      createdDate: "2023-03-20T09:30:00",
      totalInvoices: 78,
      totalPaid: 1250000,
      transactions: [
        {
          id: 4,
          type: "Invoice",
          referenceNumber: "INV-2026-0104",
          date: "2026-01-04T10:20:00",
          amount: 35000,
          runningBalance: 185000,
          description: "Floor tiles 1200×600 - 30 boxes"
        },
        {
          id: 5,
          type: "Invoice",
          referenceNumber: "INV-2025-1230",
          date: "2025-12-30T15:30:00",
          amount: 150000,
          runningBalance: 150000,
          description: "Granite slabs Black Galaxy - 40 sq.ft"
        }
      ]
    },
    {
      id: 3,
      name: "Modern Interiors",
      phone: "+91 99876 54321",
      email: "contact@moderninteriors.in",
      address: "Shop 12, Design Plaza, MG Road, Bangalore - 560001",
      gstNumber: "29AAHCM6758R1Z4",
      outstandingBalance: 95000,
      creditLimit: 300000,
      status: "Overdue",
      lastTransactionDate: "2025-12-15T13:45:00",
      createdDate: "2024-01-10T11:00:00",
      totalInvoices: 32,
      totalPaid: 450000,
      transactions: [
        {
          id: 6,
          type: "Invoice",
          referenceNumber: "INV-2025-1215",
          date: "2025-12-15T13:45:00",
          amount: 95000,
          runningBalance: 95000,
          description: "Designer wall tiles 300×600 - 80 boxes"
        },
        {
          id: 7,
          type: "Payment",
          referenceNumber: "PAY-2025-1110",
          date: "2025-11-10T14:20:00",
          amount: 120000,
          runningBalance: 0,
          paymentMethod: "UPI",
          paymentReference: "UPI2025111012345678",
          description: "Full settlement"
        }
      ]
    },
    {
      id: 4,
      name: "Kumar Tiles & Marbles",
      phone: "+91 97654 32109",
      email: null,
      address: "45/2, Tile Market, Jaipur, Rajasthan - 302001",
      gstNumber: null,
      outstandingBalance: 45000,
      creditLimit: 100000,
      status: "Active",
      lastTransactionDate: "2026-01-05T09:15:00",
      createdDate: "2025-08-22T10:30:00",
      totalInvoices: 18,
      totalPaid: 180000,
      transactions: [
        {
          id: 8,
          type: "Payment",
          referenceNumber: "PAY-2026-0105",
          date: "2026-01-05T09:15:00",
          amount: 25000,
          runningBalance: 45000,
          paymentMethod: "Cash",
          description: "Partial payment"
        },
        {
          id: 9,
          type: "Invoice",
          referenceNumber: "INV-2026-0102",
          date: "2026-01-02T16:30:00",
          amount: 70000,
          runningBalance: 70000,
          description: "Ceramic tiles 600×600 - 60 boxes"
        }
      ]
    },
    {
      id: 5,
      name: "Elite Constructions Pvt Ltd",
      phone: "+91 98123 45678",
      email: "elite.constructions@company.com",
      address: "Tower A, Business Park, Noida, Uttar Pradesh - 201301",
      gstNumber: "09AABCE2207R1Z5",
      outstandingBalance: 0,
      creditLimit: 500000,
      status: "Active",
      lastTransactionDate: "2026-01-04T11:30:00",
      createdDate: "2022-05-15T09:00:00",
      totalInvoices: 125,
      totalPaid: 2500000,
      transactions: [
        {
          id: 10,
          type: "Payment",
          referenceNumber: "PAY-2026-0104",
          date: "2026-01-04T11:30:00",
          amount: 250000,
          runningBalance: 0,
          paymentMethod: "NEFT",
          paymentReference: "NEFT202601040098765",
          description: "Full payment for December invoices"
        },
        {
          id: 11,
          type: "Advance",
          referenceNumber: "ADV-2026-0104",
          date: "2026-01-04T11:35:00",
          amount: 100000,
          runningBalance: -100000,
          paymentMethod: "NEFT",
          paymentReference: "NEFT202601040098766",
          description: "Advance for upcoming project"
        }
      ]
    }
  ];

  const filteredCustomers = mockCustomers?.filter(customer => {
    const matchesSearch = customer?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         customer?.phone?.includes(searchQuery);
    
    let matchesStatus = true;
    if (filters?.status !== 'all') {
      const statusMap = {
        'active': 'Active',
        'overdue': 'Overdue',
        'credit_exceeded': 'Credit Limit Exceeded',
        'inactive': 'Inactive'
      };
      matchesStatus = customer?.status === statusMap?.[filters?.status];
    }

    let matchesBalance = true;
    if (filters?.balanceRange !== 'all') {
      const balance = customer?.outstandingBalance;
      if (filters?.balanceRange === '0-10000') matchesBalance = balance >= 0 && balance <= 10000;
      else if (filters?.balanceRange === '10000-50000') matchesBalance = balance > 10000 && balance <= 50000;
      else if (filters?.balanceRange === '50000-100000') matchesBalance = balance > 50000 && balance <= 100000;
      else if (filters?.balanceRange === '100000+') matchesBalance = balance > 100000;
    }

    return matchesSearch && matchesStatus && matchesBalance;
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      status: 'all',
      balanceRange: 'all',
      aging: 'all',
      fromDate: '',
      toDate: ''
    });
  };

  const handleSelectCustomer = (customer) => {
    setSelectedCustomer(customer);
  };

  const totalOutstanding = mockCustomers?.reduce((sum, customer) => sum + customer?.outstandingBalance, 0);
  const overdueCount = mockCustomers?.filter(c => c?.status === 'Overdue')?.length;
  const creditExceededCount = mockCustomers?.filter(c => c?.status === 'Credit Limit Exceeded')?.length;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  return (
    <>
      <Helmet>
        <title>Customer Ledger - TileMart</title>
        <meta name="description" content="Manage customer accounts, track outstanding balances, and process payments in TileMart" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-16">
          <div className="w-full px-4 md:px-6 lg:px-8 py-4 md:py-6">
            <BreadcrumbTrail />

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                  Customer Ledger
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  Manage customer accounts and track payments
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="default"
                  iconName="Download"
                  iconPosition="left"
                >
                  Export
                </Button>
                <Button
                  variant="default"
                  size="default"
                  iconName="UserPlus"
                  iconPosition="left"
                >
                  Add Customer
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-4 md:p-6 rounded-lg bg-card border border-border elevation-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-error/10 flex items-center justify-center">
                    <Icon name="AlertCircle" size={20} className="text-error" />
                  </div>
                  <span className="text-sm text-muted-foreground">Total Outstanding</span>
                </div>
                <div className="font-heading font-bold text-2xl md:text-3xl text-error">
                  {formatCurrency(totalOutstanding)}
                </div>
              </div>

              <div className="p-4 md:p-6 rounded-lg bg-card border border-border elevation-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Icon name="Clock" size={20} className="text-warning" />
                  </div>
                  <span className="text-sm text-muted-foreground">Overdue Accounts</span>
                </div>
                <div className="font-heading font-bold text-2xl md:text-3xl text-warning">
                  {overdueCount}
                </div>
              </div>

              <div className="p-4 md:p-6 rounded-lg bg-card border border-border elevation-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-error/10 flex items-center justify-center">
                    <Icon name="TrendingUp" size={20} className="text-error" />
                  </div>
                  <span className="text-sm text-muted-foreground">Credit Exceeded</span>
                </div>
                <div className="font-heading font-bold text-2xl md:text-3xl text-error">
                  {creditExceededCount}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className={`${selectedCustomer ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
                <div className="bg-card rounded-lg border border-border elevation-2">
                  <div className="p-4 md:p-6 border-b border-border">
                    <div className="flex flex-col sm:flex-row gap-3 mb-4">
                      <div className="flex-1">
                        <Input
                          type="search"
                          placeholder="Search by name or phone..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e?.target?.value)}
                        />
                      </div>
                      <Button
                        variant="outline"
                        size="default"
                        iconName="Filter"
                        iconPosition="left"
                        onClick={() => setShowFilters(!showFilters)}
                      >
                        Filters
                      </Button>
                    </div>

                    {showFilters && (
                      <div className="mb-4">
                        <FilterPanel
                          filters={filters}
                          onFilterChange={handleFilterChange}
                          onReset={handleResetFilters}
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {filteredCustomers?.length} customers found
                      </span>
                      <div className="flex gap-1 p-1 bg-muted rounded-lg">
                        <button
                          onClick={() => setViewMode('table')}
                          className={`p-2 rounded transition-smooth ${
                            viewMode === 'table' ?'bg-card text-foreground elevation-1' :'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          <Icon name="List" size={18} />
                        </button>
                        <button
                          onClick={() => setViewMode('grid')}
                          className={`p-2 rounded transition-smooth ${
                            viewMode === 'grid' ?'bg-card text-foreground elevation-1' :'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          <Icon name="Grid3x3" size={18} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 md:p-6">
                    {viewMode === 'table' ? (
                      <CustomerTable
                        customers={filteredCustomers}
                        onSelectCustomer={handleSelectCustomer}
                        selectedCustomerId={selectedCustomer?.id}
                      />
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredCustomers?.map((customer) => (
                          <CustomerCard
                            key={customer?.id}
                            customer={customer}
                            onSelect={handleSelectCustomer}
                            isSelected={selectedCustomer?.id === customer?.id}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {selectedCustomer && (
                <div className="lg:col-span-7">
                  <div className="bg-card rounded-lg border border-border elevation-2 h-full">
                    <CustomerDetailPanel
                      customer={selectedCustomer}
                      onClose={() => setSelectedCustomer(null)}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default CustomerLedger;