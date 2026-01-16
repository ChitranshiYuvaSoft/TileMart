import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SetReorderLevelModal = ({ isOpen, onClose, products }) => {
  const [formData, setFormData] = useState({
    product: '',
    reorderLevel: '',
    maxStockLevel: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.product) newErrors.product = 'Please select a product';
    if (!formData?.reorderLevel || formData?.reorderLevel <= 0) {
      newErrors.reorderLevel = 'Please enter valid reorder level';
    }
    if (formData?.maxStockLevel && parseInt(formData?.maxStockLevel) <= parseInt(formData?.reorderLevel)) {
      newErrors.maxStockLevel = 'Max stock must be greater than reorder level';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      console.log('Reorder level data:', formData);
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
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">Set Reorder Level</h2>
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

            <Input
              label="Reorder Level"
              type="number"
              placeholder="Enter minimum stock level"
              description="System will alert when stock falls below this level"
              value={formData?.reorderLevel}
              onChange={(e) => handleChange('reorderLevel', e?.target?.value)}
              error={errors?.reorderLevel}
              required
              min="1"
            />

            <Input
              label="Maximum Stock Level (Optional)"
              type="number"
              placeholder="Enter maximum stock level"
              description="Helps prevent overstocking"
              value={formData?.maxStockLevel}
              onChange={(e) => handleChange('maxStockLevel', e?.target?.value)}
              error={errors?.maxStockLevel}
              min="1"
            />

            <div className="flex items-center gap-3 pt-4">
              <Button type="submit" variant="default" iconName="Bell" iconPosition="left" fullWidth>
                Set Reorder Level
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

export default SetReorderLevelModal;