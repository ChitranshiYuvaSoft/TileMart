import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AdvanceModal = ({ customer, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    amount: '',
    paymentMethod: '',
    referenceNumber: '',
    notes: '',
    date: new Date()?.toISOString()?.split('T')?.[0]
  });

  const [errors, setErrors] = useState({});

  const paymentMethods = [
    { value: 'cash', label: 'Cash' },
    { value: 'upi', label: 'UPI' },
    { value: 'card', label: 'Card' },
    { value: 'neft', label: 'NEFT/RTGS' },
    { value: 'cheque', label: 'Cheque' }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.amount || parseFloat(formData?.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!formData?.paymentMethod) {
      newErrors.paymentMethod = 'Please select a payment method';
    }

    if (!formData?.date) {
      newErrors.date = 'Please select a date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card rounded-lg border border-border elevation-5 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-4 md:p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">Add Advance Payment</h2>
            <p className="text-sm text-muted-foreground mt-1">{customer?.name}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-muted transition-smooth flex items-center justify-center"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">
          <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={20} className="text-accent mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">About Advance Payments</p>
                <p className="text-xs text-muted-foreground">
                  Advance payments will be automatically adjusted against future invoices. Current outstanding: {formatCurrency(customer?.outstandingBalance)}
                </p>
              </div>
            </div>
          </div>

          <Input
            label="Advance Amount"
            type="number"
            placeholder="Enter advance amount"
            value={formData?.amount}
            onChange={(e) => handleChange('amount', e?.target?.value)}
            error={errors?.amount}
            required
          />

          <Select
            label="Payment Method"
            options={paymentMethods}
            value={formData?.paymentMethod}
            onChange={(value) => handleChange('paymentMethod', value)}
            error={errors?.paymentMethod}
            placeholder="Select payment method"
            required
          />

          <Input
            label="Reference Number"
            type="text"
            placeholder="Transaction ID / Cheque No."
            value={formData?.referenceNumber}
            onChange={(e) => handleChange('referenceNumber', e?.target?.value)}
            description="Optional for cash payments"
          />

          <Input
            label="Payment Date"
            type="date"
            value={formData?.date}
            onChange={(e) => handleChange('date', e?.target?.value)}
            error={errors?.date}
            required
          />

          <Input
            label="Notes"
            type="text"
            placeholder="Additional notes (optional)"
            value={formData?.notes}
            onChange={(e) => handleChange('notes', e?.target?.value)}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              iconName="Check"
              iconPosition="left"
              fullWidth
            >
              Add Advance
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdvanceModal;