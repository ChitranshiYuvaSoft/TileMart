import React from 'react';
import Icon from '../../../components/AppIcon';


const SupplierInfoPanel = ({ supplier }) => {
  if (!supplier) {
    return (
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <div className="text-center py-8">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">Select a supplier to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4">
        Supplier Information
      </h3>
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="Building2" size={32} color="var(--color-primary)" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-base md:text-lg font-heading font-semibold text-foreground mb-1">
              {supplier?.name}
            </h4>
            <p className="text-sm text-muted-foreground">
              {supplier?.category}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-3 border-t border-border">
          <div className="flex items-start gap-3">
            <Icon name="Phone" size={18} className="text-muted-foreground mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-0.5">Phone</p>
              <p className="text-sm text-foreground font-medium">{supplier?.phone}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Icon name="Mail" size={18} className="text-muted-foreground mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-0.5">Email</p>
              <p className="text-sm text-foreground font-medium break-all">{supplier?.email}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Icon name="MapPin" size={18} className="text-muted-foreground mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-0.5">Address</p>
              <p className="text-sm text-foreground">{supplier?.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Icon name="FileText" size={18} className="text-muted-foreground mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-0.5">GST Number</p>
              <p className="text-sm text-foreground font-medium data-text">{supplier?.gstNumber}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
          <div className="bg-muted rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Outstanding</p>
            <p className="text-base md:text-lg font-heading font-bold text-error data-text">
              ₹{supplier?.outstanding?.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="bg-muted rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Credit Terms</p>
            <p className="text-base md:text-lg font-heading font-bold text-foreground">
              {supplier?.creditTerms} Days
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">Recent Purchases</h4>
          <div className="space-y-2">
            {supplier?.recentPurchases?.map((purchase) => (
              <div key={purchase?.id} className="flex items-center justify-between p-2 bg-muted rounded-md">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {purchase?.invoiceNumber}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(purchase.date)?.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                  </p>
                </div>
                <p className="text-sm font-medium text-foreground data-text ml-2">
                  ₹{purchase?.amount?.toLocaleString('en-IN')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplierInfoPanel;