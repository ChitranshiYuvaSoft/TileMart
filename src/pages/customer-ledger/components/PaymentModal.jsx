import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PaymentModal = ({ customer, onClose, onSubmit }) => {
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

    if (parseFloat(formData?.amount) > customer?.outstandingBalance) {
      newErrors.amount = 'Amount cannot exceed outstanding balance';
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
            <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">Record Payment</h2>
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
          <div className="p-4 rounded-lg bg-muted">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Outstanding Balance</span>
              <span className="font-heading font-semibold text-lg text-error">
                {formatCurrency(customer?.outstandingBalance)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Credit Limit</span>
              <span className="text-sm font-medium text-foreground">
                {formatCurrency(customer?.creditLimit)}
              </span>
            </div>
          </div>

          <Input
            label="Payment Amount"
            type="number"
            placeholder="Enter amount"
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
              Record Payment
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;