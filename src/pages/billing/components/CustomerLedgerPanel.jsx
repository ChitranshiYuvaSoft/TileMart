import React from 'react';
import Icon from '../../../components/AppIcon';
import { formatDate } from 'utils/dateUtils';

const CustomerLedgerPanel = ({ customer }) => {
  if (!customer) {
    return (
      <div className="bg-card border border-border rounded-[10px] p-6 md:p-8 text-center">
        <Icon name="UserX" size={48} className="mx-auto mb-4 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          Select a customer to view ledger details
        </p>
      </div>
    );
  }

  const recentTransactions = [
    {
      id: 1,
      date: "2026-01-03",
      type: "Invoice",
      invoiceNumber: "INV-2026-0045",
      amount: 45000,
      balance: 125000
    },
    {
      id: 2,
      date: "2025-12-28",
      type: "Payment",
      reference: "NEFT",
      amount: -30000,
      balance: 80000
    },
    {
      id: 3,
      date: "2025-12-20",
      type: "Invoice",
      invoiceNumber: "INV-2025-0892",
      amount: 65000,
      balance: 110000
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(Math.abs(amount));
  };


  const creditUtilization = (customer?.outstandingBalance / customer?.creditLimit) * 100;
  const availableCredit = customer?.creditLimit - customer?.outstandingBalance;

  return (
    <div className="bg-card border border-border rounded-[10px] p-4 md:p-6 space-y-4 md:space-y-6">
      <div className="flex items-center gap-2 pb-3 border-b border-border">
        <Icon name="User" size={20} color="var(--color-primary)" />
        <h3 className="text-lg font-heading font-semibold text-foreground">Customer Details</h3>
      </div>
      <div className="space-y-4">
        <div>
          <div className="text-sm font-medium text-foreground mb-1">{customer?.name}</div>
          <div className="text-xs text-muted-foreground space-y-0.5">
            <div className="flex items-center gap-1">
              <Icon name="Phone" size={12} />
              {customer?.phone}
            </div>
            <div className="flex items-center gap-1">
              <Icon name="Mail" size={12} />
              {customer?.email}
            </div>
            <div className="flex items-center gap-1">
              <Icon name="FileText" size={12} />
              {customer?.gstNumber}
            </div>
          </div>
        </div>

        <div className="bg-muted/50 rounded-md p-3 md:p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Outstanding Balance</span>
            <span className={`text-base md:text-lg font-semibold ${customer?.outstandingBalance > 0 ? 'text-warning' : 'text-success'}`}>
              {formatCurrency(customer?.outstandingBalance)}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Credit Limit</span>
              <span className="font-medium text-foreground">{formatCurrency(customer?.creditLimit)}</span>
            </div>
            <div className="w-full bg-border rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all ${
                  creditUtilization > 80 ? 'bg-error' : creditUtilization > 50 ? 'bg-warning' : 'bg-success'
                }`}
                style={{ width: `${Math.min(creditUtilization, 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Available Credit</span>
              <span className="font-medium text-foreground">{formatCurrency(availableCredit)}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="text-sm font-medium text-foreground mb-3">Recent Transactions</div>
          <div className="space-y-2">
            {recentTransactions?.map((transaction) => (
              <div
                key={transaction?.id}
                className="bg-muted/30 rounded-md p-3 hover:bg-muted/50 transition-smooth"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground truncate">
                      {transaction?.type}
                      {transaction?.invoiceNumber && ` - ${transaction?.invoiceNumber}`}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatDate(transaction?.date)}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`text-sm font-semibold ${transaction?.amount > 0 ? 'text-warning' : 'text-success'}`}>
                      {transaction?.amount > 0 ? '+' : ''}{formatCurrency(transaction?.amount)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Bal: {formatCurrency(transaction?.balance)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-md p-3 text-xs">
          <div className="flex items-start gap-2">
            <Icon name="Info" size={14} className="text-primary mt-0.5 flex-shrink-0" />
            <p className="text-muted-foreground">
              Last payment received on 28 Dec 2025 via NEFT
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerLedgerPanel;