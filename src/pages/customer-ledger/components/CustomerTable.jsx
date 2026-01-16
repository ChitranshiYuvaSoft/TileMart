import React from 'react';
import Icon from '../../../components/AppIcon';
import { formatDate } from 'utils/dateUtils';

const CustomerTable = ({ customers, onSelectCustomer, selectedCustomerId }) => {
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


  const getCreditUtilization = (balance, limit) => {
    return ((balance / limit) * 100)?.toFixed(0);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Customer Name</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Contact</th>
            <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Outstanding</th>
            <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Credit Limit</th>
            <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Utilization</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Last Transaction</th>
            <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
          </tr>
        </thead>
        <tbody>
          {customers?.map((customer) => {
            const utilization = getCreditUtilization(customer?.outstandingBalance, customer?.creditLimit);
            return (
              <tr
                key={customer?.id}
                onClick={() => onSelectCustomer(customer)}
                className={`border-b border-border cursor-pointer transition-smooth ${
                  selectedCustomerId === customer?.id
                    ? 'bg-primary/5' :'hover:bg-muted/50'
                }`}
              >
                <td className="py-3 px-4">
                  <div className="font-medium text-foreground">{customer?.name}</div>
                  <div className="text-xs text-muted-foreground">{customer?.gstNumber || 'No GST'}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Icon name="Phone" size={14} className="text-muted-foreground" />
                    {customer?.phone}
                  </div>
                  {customer?.email && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                      <Icon name="Mail" size={12} />
                      {customer?.email}
                    </div>
                  )}
                </td>
                <td className={`py-3 px-4 text-right font-heading font-semibold ${getBalanceColor(customer?.outstandingBalance, customer?.creditLimit)}`}>
                  {formatCurrency(customer?.outstandingBalance)}
                </td>
                <td className="py-3 px-4 text-right text-sm text-foreground">
                  {formatCurrency(customer?.creditLimit)}
                </td>
                <td className="py-3 px-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs font-medium text-foreground">{utilization}%</span>
                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-smooth ${
                          utilization >= 90 ? 'bg-error' :
                          utilization >= 70 ? 'bg-warning': 'bg-success'
                        }`}
                        style={{ width: `${Math.min(utilization, 100)}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-foreground">
                  {formatDate(customer?.lastTransactionDate)}
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(customer?.status)}`}>
                    {customer?.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;