import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const ProductLineItem = ({ item, onUpdate, onRemove, availableProducts }) => {
  const [showDiscount, setShowDiscount] = useState(false);

  const unitOptions = [
    { value: 'box', label: 'Box' },
    { value: 'sqft', label: 'Sq.ft' }
  ];

  const discountTypeOptions = [
    { value: 'percentage', label: '%' },
    { value: 'amount', label: '₹' }
  ];

  const handleProductChange = (productId) => {
    const product = availableProducts?.find(p => p?.id === parseInt(productId));
    if (product) {
      onUpdate({
        ...item,
        productId: product?.id,
        productName: product?.name,
        brand: product?.brand,
        size: product?.size,
        boxCoverage: product?.boxCoverage,
        availableStock: product?.stock,
        rate: product?.sellingPrice,
        gstRate: product?.gstRate
      });
    }
  };

  const handleUnitChange = (unit) => {
    onUpdate({ ...item, unit });
  };

  const handleQuantityChange = (e) => {
    const quantity = parseFloat(e?.target?.value) || 0;
    onUpdate({ ...item, quantity });
  };

  const handleRateChange = (e) => {
    const rate = parseFloat(e?.target?.value) || 0;
    onUpdate({ ...item, rate });
  };

  const handleDiscountChange = (field, value) => {
    onUpdate({
      ...item,
      discount: {
        ...item?.discount,
        [field]: field === 'value' ? parseFloat(value) || 0 : value
      }
    });
  };

  const calculateAmount = () => {
    let baseAmount = item?.quantity * item?.rate;
    
    if (item?.discount?.value > 0) {
      if (item?.discount?.type === 'percentage') {
        baseAmount -= (baseAmount * item?.discount?.value) / 100;
      } else {
        baseAmount -= item?.discount?.value;
      }
    }
    
    return baseAmount;
  };

  const calculateGST = () => {
    const amount = calculateAmount();
    return (amount * item?.gstRate) / 100;
  };

  const calculateTotal = () => {
    return calculateAmount() + calculateGST();
  };

  const getConvertedQuantity = () => {
    if (item?.unit === 'box') {
      return `${(item?.quantity * item?.boxCoverage)?.toFixed(2)} Sq.ft`;
    } else {
      return `${(item?.quantity / item?.boxCoverage)?.toFixed(2)} Boxes`;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    })?.format(amount);
  };

  const productOptions = availableProducts?.map(product => ({
    value: product?.id?.toString(),
    label: `${product?.name} - ${product?.brand} (${product?.size})`,
    description: `Stock: ${product?.stock} boxes • ${formatCurrency(product?.sellingPrice)}/box`
  }));

  return (
    <div className="bg-card border border-border rounded-[10px] p-3 md:p-4">
      <div className="flex items-start gap-2 md:gap-3">
        <div className="flex-1 space-y-3 md:space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
            <Select
              label="Product"
              options={productOptions}
              value={item?.productId?.toString() || ''}
              onChange={handleProductChange}
              searchable
              required
            />

            <div className="grid grid-cols-2 gap-2 md:gap-3">
              <Select
                label="Unit"
                options={unitOptions}
                value={item?.unit}
                onChange={handleUnitChange}
              />
              <Input
                label="Quantity"
                type="number"
                value={item?.quantity || ''}
                onChange={handleQuantityChange}
                placeholder="0"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          {item?.productId && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Icon name="Package" size={14} />
                Available: {item?.availableStock} boxes
              </span>
              <span>•</span>
              <span>{item?.boxCoverage} Sq.ft/box</span>
              {item?.quantity > 0 && (
                <>
                  <span>•</span>
                  <span className="text-primary font-medium">
                    {getConvertedQuantity()}
                  </span>
                </>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            <Input
              label="Rate"
              type="number"
              value={item?.rate || ''}
              onChange={handleRateChange}
              placeholder="0.00"
              min="0"
              step="0.01"
            />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">Discount</label>
                <button
                  onClick={() => setShowDiscount(!showDiscount)}
                  className="text-xs text-primary hover:underline"
                >
                  {showDiscount ? 'Remove' : 'Add'}
                </button>
              </div>
              {showDiscount && (
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={item?.discount?.value || ''}
                    onChange={(e) => handleDiscountChange('value', e?.target?.value)}
                    placeholder="0"
                    min="0"
                    className="flex-1"
                  />
                  <Select
                    options={discountTypeOptions}
                    value={item?.discount?.type}
                    onChange={(value) => handleDiscountChange('type', value)}
                    className="w-20"
                  />
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-foreground">Amount</label>
              <div className="text-lg font-semibold text-foreground">
                {formatCurrency(calculateTotal())}
              </div>
              <div className="text-xs text-muted-foreground">
                GST {item?.gstRate}%: {formatCurrency(calculateGST())}
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onRemove}
          className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-destructive/10 text-destructive transition-smooth flex-shrink-0"
          aria-label="Remove item"
        >
          <Icon name="Trash2" size={16} />
        </button>
      </div>
    </div>
  );
};

export default ProductLineItem;