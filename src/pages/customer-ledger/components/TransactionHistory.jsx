import React from 'react';
import Icon from '../../../components/AppIcon';
import { formatDate, formatTime } from 'utils/dateUtils';

const TransactionHistory = ({ transactions }) => {
  const getTransactionIcon = (type) => {
    const icons = {
      'Invoice': 'Receipt',
      'Payment': 'ArrowDownLeft',
      'Advance': 'Wallet',
      'Adjustment': 'RefreshCw'
    };
    return icons?.[type] || 'FileText';
  };

  const getTransactionColor = (type) => {
    const colors = {
      'Invoice': 'text-error',
      'Payment': 'text-success',
      'Advance': 'text-accent',
      'Adjustment': 'text-warning'
    };
    return colors?.[type] || 'text-foreground';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };


  return (
    <div className="space-y-3">
      {transactions?.map((transaction, index) => (
        <div
          key={transaction?.id}
          className="p-4 rounded-lg border border-border bg-card hover:border-primary/50 transition-smooth"
        >
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 ${getTransactionColor(transaction?.type)}`}>
              <Icon name={getTransactionIcon(transaction?.type)} size={20} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground mb-1">
                    {transaction?.type} #{transaction?.referenceNumber}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{formatDate(transaction?.date)}</span>
                    <span>•</span>
                    <span>{formatTime(transaction?.date)}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-heading font-semibold text-base ${
                    transaction?.type === 'Invoice' ? 'text-error' : 'text-success'
                  }`}>
                    {transaction?.type === 'Invoice' ? '+' : '-'}{formatCurrency(transaction?.amount)}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Balance: {formatCurrency(transaction?.runningBalance)}
                  </div>
                </div>
              </div>

              {transaction?.description && (
                <p className="text-sm text-muted-foreground mb-2">{transaction?.description}</p>
              )}

              {transaction?.paymentMethod && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon name="CreditCard" size={12} />
                  <span>{transaction?.paymentMethod}</span>
                  {transaction?.paymentReference && (
                    <>
                      <span>•</span>
                      <span>Ref: {transaction?.paymentReference}</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionHistory;