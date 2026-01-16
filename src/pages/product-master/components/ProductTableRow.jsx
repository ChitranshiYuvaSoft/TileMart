import React from 'react';
import Icon from '../../../components/AppIcon';


const ProductTableRow = ({ product, onEdit, onDuplicate, onDelete, isSelected, onSelect }) => {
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
    <tr className={`border-b border-border hover:bg-muted/50 transition-smooth ${isSelected ? 'bg-primary/5' : ''}`}>
      <td className="px-4 py-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelect(product?.id, e?.target?.checked)}
          className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary"
        />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center overflow-hidden">
            <Icon name="Grid3x3" size={20} className="text-muted-foreground" />
          </div>
          <div>
            <div className="font-medium text-foreground">{product?.name}</div>
            <div className="text-xs text-muted-foreground">{product?.code}</div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="text-sm text-foreground">{product?.brand}</div>
      </td>
      <td className="px-4 py-3">
        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getCategoryBadgeColor(product?.category)}`}>
          {product?.category}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="text-sm text-foreground">{product?.size}</div>
      </td>
      <td className="px-4 py-3">
        <div className="text-sm text-foreground">{product?.finish}</div>
      </td>
      <td className="px-4 py-3">
        <div className="text-sm text-foreground">{product?.boxCoverage} sq.ft</div>
        <div className="text-xs text-muted-foreground">{product?.pcsPerBox} pcs/box</div>
      </td>
      <td className="px-4 py-3">
        <div className={`text-sm font-medium ${getStockStatusColor(product?.warehouseStock)}`}>
          {product?.warehouseStock} boxes
        </div>
      </td>
      <td className="px-4 py-3">
        <div className={`text-sm font-medium ${getStockStatusColor(product?.showroomStock)}`}>
          {product?.showroomStock} boxes
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="text-sm font-medium text-foreground">₹{product?.sellingPrice?.toLocaleString('en-IN')}</div>
        <div className="text-xs text-muted-foreground">₹{product?.purchasePrice?.toLocaleString('en-IN')} cost</div>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(product)}
            className="p-1.5 hover:bg-muted rounded-md transition-smooth"
            aria-label="Edit product"
          >
            <Icon name="Pencil" size={16} className="text-muted-foreground" />
          </button>
          <button
            onClick={() => onDuplicate(product)}
            className="p-1.5 hover:bg-muted rounded-md transition-smooth"
            aria-label="Duplicate product"
          >
            <Icon name="Copy" size={16} className="text-muted-foreground" />
          </button>
          <button
            onClick={() => onDelete(product)}
            className="p-1.5 hover:bg-error/10 rounded-md transition-smooth"
            aria-label="Delete product"
          >
            <Icon name="Trash2" size={16} className="text-error" />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ProductTableRow;