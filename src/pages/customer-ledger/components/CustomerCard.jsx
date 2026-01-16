import React from 'react';
import Icon from '../../../components/AppIcon';
import { formatDate } from 'utils/dateUtils';

const CustomerCard = ({ customer, onSelect, isSelected }) => {
  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-success/10 text-success',
      'Overdue': 'bg-error/10 text-error',
      'Credit Limit Exceeded': 'bg-warning/10 text-warning',
      'Inactive': 'bg-muted text-muted-foreground'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  const getBalanceColor = (balance, creditLimit) => {
    if (balance <= 0) return 'text-success';
    if (balance >= creditLimit * 0.9) return 'text-error';
    if (balance >= creditLimit * 0.7) return 'text-warning';
    return 'text-foreground';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };


  const creditUtilization = ((customer?.outstandingBalance / customer?.creditLimit) * 100)?.toFixed(0);

  return (
    <div
      onClick={() => onSelect(customer)}
      className={`p-4 rounded-lg border transition-smooth cursor-pointer ${
        isSelected
          ? 'border-primary bg-primary/5 elevation-2' :'border-border bg-card hover:border-primary/50 hover:elevation-1'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-semibold text-base text-foreground mb-1 truncate">
            {customer?.name}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Phone" size={14} />
            <span>{customer?.phone}</span>
          </div>
        </div>
        <span className={`px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap ${getStatusColor(customer?.status)}`}>
          {customer?.status}
        </span>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Outstanding</span>
          <span className={`font-heading font-semibold text-base ${getBalanceColor(customer?.outstandingBalance, customer?.creditLimit)}`}>
            {formatCurrency(customer?.outstandingBalance)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Credit Limit</span>
          <span className="text-sm font-medium text-foreground">
            {formatCurrency(customer?.creditLimit)}
          </span>
        </div>

        <div className="pt-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground">Credit Utilization</span>
            <span className="text-xs font-medium text-foreground">{creditUtilization}%</span>
          </div>
          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-smooth ${
                creditUtilization >= 90 ? 'bg-error' :
                creditUtilization >= 70 ? 'bg-warning': 'bg-success'
              }`}
              style={{ width: `${Math.min(creditUtilization, 100)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">Last Transaction</span>
          <span className="text-xs font-medium text-foreground">{formatDate(customer?.lastTransactionDate)}</span>
        </div>
      </div>
    </div>
  );
};

export default CustomerCard;