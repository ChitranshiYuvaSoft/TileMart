import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductCard = ({ product, onEdit, onDuplicate, onDelete, isSelected, onSelect }) => {
  const getStockStatusColor = (stock) => {
    if (stock === 0) return 'text-error';
    if (stock < 10) return 'text-warning';
    return 'text-success';
  };

  const getCategoryBadgeColor = (category) => {
    const colors = {
      'Wall': 'bg-primary/10 text-primary',
      'Floor': 'bg-secondary/10 text-secondary',
      'Marble': 'bg-accent/10 text-accent',
      'Granite': 'bg-muted text-muted-foreground'
    };
    return colors?.[category] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 transition-smooth ${isSelected ? 'ring-2 ring-primary' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => onSelect(product?.id, e?.target?.checked)}
            className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-foreground">{product?.name}</h3>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${getCategoryBadgeColor(product?.category)}`}>
                {product?.category}
              </span>
            </div>
            <div className="text-xs text-muted-foreground mb-2">{product?.code}</div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <div className="text-xs text-muted-foreground mb-0.5">Brand</div>
          <div className="text-sm text-foreground font-medium">{product?.brand}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-0.5">Size</div>
          <div className="text-sm text-foreground font-medium">{product?.size}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-0.5">Finish</div>
          <div className="text-sm text-foreground font-medium">{product?.finish}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-0.5">Coverage</div>
          <div className="text-sm text-foreground font-medium">{product?.boxCoverage} sq.ft</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-3 p-3 bg-muted/50 rounded-md">
        <div>
          <div className="text-xs text-muted-foreground mb-0.5">Warehouse</div>
          <div className={`text-sm font-medium ${getStockStatusColor(product?.warehouseStock)}`}>
            {product?.warehouseStock} boxes
          </div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-0.5">Showroom</div>
          <div className={`text-sm font-medium ${getStockStatusColor(product?.showroomStock)}`}>
            {product?.showroomStock} boxes
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-xs text-muted-foreground mb-0.5">Selling Price</div>
          <div className="text-base font-medium text-foreground">₹{product?.sellingPrice?.toLocaleString('en-IN')}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-muted-foreground mb-0.5">Cost Price</div>
          <div className="text-sm text-muted-foreground">₹{product?.purchasePrice?.toLocaleString('en-IN')}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 pt-3 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          iconName="Pencil"
          iconPosition="left"
          onClick={() => onEdit(product)}
          className="flex-1"
        >
          Edit
        </Button>
        <button
          onClick={() => onDuplicate(product)}
          className="p-2 hover:bg-muted rounded-md transition-smooth"
          aria-label="Duplicate product"
        >
          <Icon name="Copy" size={16} className="text-muted-foreground" />
        </button>
        <button
          onClick={() => onDelete(product)}
          className="p-2 hover:bg-error/10 rounded-md transition-smooth"
          aria-label="Delete product"
        >
          <Icon name="Trash2" size={16} className="text-error" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;