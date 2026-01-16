import React from 'react';
import Icon from '../../../components/AppIcon';

const StockImpactPreview = ({ lineItems, products }) => {
  const getStockImpact = () => {
    return lineItems?.filter(item => item?.productId && item?.quantity)?.map(item => {
        const product = products?.find(p => p?.value === item?.productId);
        if (!product) return null;

        const currentStock = product?.currentStock || 0;
        const addedQuantity = parseFloat(item?.quantity) || 0;
        const projectedStock = currentStock + addedQuantity;

        return {
          productName: product?.label,
          currentStock,
          addedQuantity,
          projectedStock,
          unit: product?.unit || 'Box',
          lowStockThreshold: product?.lowStockThreshold || 10
        };
      })?.filter(Boolean);
  };

  const stockImpacts = getStockImpact();

  if (stockImpacts?.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4">
          Stock Impact Preview
        </h3>
        <div className="text-center py-8">
          <Icon name="Package" size={48} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">Add products to see stock impact</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4">
        Stock Impact Preview
      </h3>
      <div className="space-y-3">
        {stockImpacts?.map((impact, index) => (
          <div key={index} className="border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-sm md:text-base font-medium text-foreground flex-1 min-w-0 pr-2">
                {impact?.productName}
              </h4>
              <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-md whitespace-nowrap">
                {impact?.unit}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Current</p>
                <p className="text-base md:text-lg font-heading font-bold text-foreground data-text">
                  {impact?.currentStock}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-1">Adding</p>
                <p className="text-base md:text-lg font-heading font-bold text-success data-text">
                  +{impact?.addedQuantity}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-1">Projected</p>
                <p className="text-base md:text-lg font-heading font-bold text-primary data-text">
                  {impact?.projectedStock}
                </p>
              </div>
            </div>

            {impact?.projectedStock > impact?.lowStockThreshold && (
              <div className="mt-3 flex items-start gap-2 p-2 bg-success/10 rounded-md">
                <Icon name="CheckCircle2" size={16} className="text-success mt-0.5" />
                <p className="text-xs text-success">
                  Stock will be above low stock threshold ({impact?.lowStockThreshold} {impact?.unit})
                </p>
              </div>
            )}

            {impact?.projectedStock <= impact?.lowStockThreshold && (
              <div className="mt-3 flex items-start gap-2 p-2 bg-warning/10 rounded-md">
                <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                <p className="text-xs text-warning">
                  Stock will still be at or below low stock threshold
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-muted rounded-lg">
        <div className="flex items-start gap-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground">
              Stock will be automatically updated in the selected warehouse upon purchase confirmation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockImpactPreview;