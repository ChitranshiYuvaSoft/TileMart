import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OutstandingPaymentsCard = ({ suppliers }) => {
  const totalOutstanding = suppliers?.reduce((sum, supplier) => sum + supplier?.outstanding, 0);
  const overdueSuppliers = suppliers?.filter(s => s?.isOverdue)?.length;

  const topOutstandingSuppliers = [...suppliers]?.sort((a, b) => b?.outstanding - a?.outstanding)?.slice(0, 5);

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
          Outstanding Payments
        </h3>
        <Button
          variant="outline"
          size="sm"
          iconName="FileText"
          iconPosition="left"
        >
          Report
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-error/10 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-error/20 rounded-lg flex items-center justify-center">
              <Icon name="AlertCircle" size={20} color="var(--color-error)" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Total Outstanding</p>
              <p className="text-xl md:text-2xl font-heading font-bold text-error data-text">
                ₹{totalOutstanding?.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-warning/10 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center">
              <Icon name="Clock" size={20} color="var(--color-warning)" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Overdue Suppliers</p>
              <p className="text-xl md:text-2xl font-heading font-bold text-warning">
                {overdueSuppliers}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Top Outstanding Suppliers</h4>
        {topOutstandingSuppliers?.map((supplier) => (
          <div key={supplier?.value} className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex-1 min-w-0 pr-3">
              <p className="text-sm font-medium text-foreground truncate">
                {supplier?.label}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  Due: {new Date(supplier.dueDate)?.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                </span>
                {supplier?.isOverdue && (
                  <span className="text-xs px-2 py-0.5 bg-error/10 text-error rounded-md">
                    Overdue
                  </span>
                )}
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-error data-text">
                ₹{supplier?.outstanding?.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <Button
          variant="default"
          size="default"
          iconName="CreditCard"
          iconPosition="left"
          fullWidth
        >
          Make Payment
        </Button>
      </div>
    </div>
  );
};

export default OutstandingPaymentsCard;