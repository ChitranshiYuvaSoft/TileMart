import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const StockTransferModal = ({ isOpen, onClose, products }) => {
  const [formData, setFormData] = useState({
    product: '',
    fromLocation: '',
    toLocation: '',
    quantity: '',
    reason: ''
  });

  const [errors, setErrors] = useState({});

  const locationOptions = [
    { value: 'warehouse', label: 'Warehouse' },
    { value: 'showroom', label: 'Showroom' }
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.product) newErrors.product = 'Please select a product';
    if (!formData?.fromLocation) newErrors.fromLocation = 'Please select source location';
    if (!formData?.toLocation) newErrors.toLocation = 'Please select destination location';
    if (!formData?.quantity || formData?.quantity <= 0) newErrors.quantity = 'Please enter valid quantity';
    if (formData?.fromLocation === formData?.toLocation) {
      newErrors.toLocation = 'Destination must be different from source';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      console.log('Transfer data:', formData);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[1100]" onClick={onClose} />
      <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-lg elevation-4 w-full max-w-lg max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">Stock Transfer</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-md hover:bg-muted transition-smooth flex items-center justify-center"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">
            <Select
              label="Select Product"
              placeholder="Choose product to transfer"
              options={products?.map(p => ({ value: p?.id, label: p?.name }))}
              value={formData?.product}
              onChange={(value) => handleChange('product', value)}
              error={errors?.product}
              required
              searchable
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="From Location"
                placeholder="Source"
                options={locationOptions}
                value={formData?.fromLocation}
                onChange={(value) => handleChange('fromLocation', value)}
                error={errors?.fromLocation}
                required
              />

              <Select
                label="To Location"
                placeholder="Destination"
                options={locationOptions}
                value={formData?.toLocation}
                onChange={(value) => handleChange('toLocation', value)}
                error={errors?.toLocation}
                required
              />
            </div>

            <Input
              label="Quantity"
              type="number"
              placeholder="Enter quantity to transfer"
              value={formData?.quantity}
              onChange={(e) => handleChange('quantity', e?.target?.value)}
              error={errors?.quantity}
              required
              min="1"
            />

            <Input
              label="Reason (Optional)"
              type="text"
              placeholder="Enter reason for transfer"
              value={formData?.reason}
              onChange={(e) => handleChange('reason', e?.target?.value)}
            />

            <div className="flex items-center gap-3 pt-4">
              <Button type="submit" variant="default" iconName="ArrowRightLeft" iconPosition="left" fullWidth>
                Transfer Stock
              </Button>
              <Button type="button" variant="outline" onClick={onClose} fullWidth>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default StockTransferModal;