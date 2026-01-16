import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const AddCustomerModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    gstNumber: '',
    address: '',
    creditLimit: ''
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Customer name is required';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[+]?[0-9]{10,15}$/?.test(formData?.phone?.replace(/\s/g, ''))) {
      newErrors.phone = 'Invalid phone number';
    }

    if (formData?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (formData?.gstNumber && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/?.test(formData?.gstNumber)) {
      newErrors.gstNumber = 'Invalid GST number format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (validateForm()) {
      const newCustomer = {
        id: Date.now(),
        name: formData?.name,
        phone: formData?.phone,
        email: formData?.email || 'N/A',
        gstNumber: formData?.gstNumber || 'N/A',
        address: formData?.address || 'N/A',
        creditLimit: parseFloat(formData?.creditLimit) || 100000,
        outstandingBalance: 0
      };

      onAdd(newCustomer);
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      gstNumber: '',
      address: '',
      creditLimit: ''
    });
    setErrors({});
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[200]"
        onClick={handleClose}
      />
      <div className="fixed inset-0 z-[201] flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-[14px] elevation-5 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="UserPlus" size={20} color="var(--color-primary)" />
              </div>
              <h2 className="text-xl font-heading font-semibold text-foreground">Add New Customer</h2>
            </div>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-muted transition-smooth"
              aria-label="Close modal"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="space-y-4 md:space-y-5">
              <Input
                label="Customer Name"
                type="text"
                name="name"
                value={formData?.name}
                onChange={handleChange}
                placeholder="Enter customer name"
                error={errors?.name}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData?.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  error={errors?.phone}
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData?.email}
                  onChange={handleChange}
                  placeholder="customer@example.com"
                  error={errors?.email}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="GST Number"
                  type="text"
                  name="gstNumber"
                  value={formData?.gstNumber}
                  onChange={handleChange}
                  placeholder="29ABCDE1234F1Z5"
                  error={errors?.gstNumber}
                  description="15-character GST identification number"
                />

                <Input
                  label="Credit Limit"
                  type="number"
                  name="creditLimit"
                  value={formData?.creditLimit}
                  onChange={handleChange}
                  placeholder="100000"
                  min="0"
                  step="1000"
                  description="Maximum credit allowed"
                />
              </div>

              <Input
                label="Address"
                type="text"
                name="address"
                value={formData?.address}
                onChange={handleChange}
                placeholder="Enter complete address"
              />

              <div className="bg-muted/50 rounded-md p-3 md:p-4">
                <div className="flex items-start gap-2">
                  <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-muted-foreground">
                    <p className="font-medium text-foreground mb-1">Quick Add Tips:</p>
                    <ul className="space-y-0.5 list-disc list-inside">
                      <li>Only name and phone are mandatory</li>
                      <li>GST number format: 2 digits + 5 letters + 4 digits + 1 letter + 1 digit/letter + Z + 1 digit/letter</li>
                      <li>Default credit limit is ₹1,00,000 if not specified</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </form>

          <div className="flex items-center justify-end gap-3 p-4 md:p-6 border-t border-border">
            <Button
              variant="outline"
              onClick={handleClose}
              type="button"
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleSubmit}
              iconName="Check"
              iconPosition="left"
            >
              Add Customer
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddCustomerModal;