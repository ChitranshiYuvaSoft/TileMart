import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AdjustInventoryModal = ({ isOpen, onClose, products }) => {
  const [formData, setFormData] = useState({
    product: '',
    location: '',
    adjustmentType: '',
    quantity: '',
    reason: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const locationOptions = [
    { value: 'warehouse', label: 'Warehouse' },
    { value: 'showroom', label: 'Showroom' }
  ];

  const adjustmentTypeOptions = [
    { value: 'add', label: 'Add Stock' },
    { value: 'remove', label: 'Remove Stock' },
    { value: 'damage', label: 'Mark as Damaged' }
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
    if (!formData?.location) newErrors.location = 'Please select location';
    if (!formData?.adjustmentType) newErrors.adjustmentType = 'Please select adjustment type';
    if (!formData?.quantity || formData?.quantity <= 0) newErrors.quantity = 'Please enter valid quantity';
    if (!formData?.reason) newErrors.reason = 'Please provide a reason';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      console.log('Adjustment data:', formData);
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
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">Adjust Inventory</h2>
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
              placeholder="Choose product"
              options={products?.map(p => ({ value: p?.id, label: p?.name }))}
              value={formData?.product}
              onChange={(value) => handleChange('product', value)}
              error={errors?.product}
              required
              searchable
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Location"
                placeholder="Select location"
                options={locationOptions}
                value={formData?.location}
                onChange={(value) => handleChange('location', value)}
                error={errors?.location}
                required
              />

              <Select
                label="Adjustment Type"
                placeholder="Select type"
                options={adjustmentTypeOptions}
                value={formData?.adjustmentType}
                onChange={(value) => handleChange('adjustmentType', value)}
                error={errors?.adjustmentType}
                required
              />
            </div>

            <Input
              label="Quantity"
              type="number"
              placeholder="Enter quantity"
              value={formData?.quantity}
              onChange={(e) => handleChange('quantity', e?.target?.value)}
              error={errors?.quantity}
              required
              min="1"
            />

            <Input
              label="Reason"
              type="text"
              placeholder="Enter reason for adjustment"
              value={formData?.reason}
              onChange={(e) => handleChange('reason', e?.target?.value)}
              error={errors?.reason}
              required
            />

            <Input
              label="Additional Notes (Optional)"
              type="text"
              placeholder="Add any additional notes"
              value={formData?.notes}
              onChange={(e) => handleChange('notes', e?.target?.value)}
            />

            <div className="flex items-center gap-3 pt-4">
              <Button type="submit" variant="default" iconName="Settings" iconPosition="left" fullWidth>
                Adjust Inventory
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

export default AdjustInventoryModal;